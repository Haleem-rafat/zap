import api from '@app/api';
import { envConfig } from '@app/config';
import { router } from '@app/router';
import { EAPI } from '@constants/endpoints';
import { ELocalStorageKeys } from '@constants/keys';
import { ROUTES } from '@constants/routes';
import {
  ILoginData,
  ILoginResponseData,
  IRegisterData,
  IRegisterPayload,
  IVerifyForgetEmailData,
} from '@servicesTypes/auth.types';
import axios, { AxiosResponse } from 'axios';
import jwt_decode from 'jwt-decode';
import moment from 'moment';
import * as Yup from 'yup';


import { ICustomResponse, IFormField } from '../api-types';

let accessToken = localStorage.getItem(ELocalStorageKeys.ACCESS_TOKEN) ?? '';
let refreshToken = localStorage.getItem(ELocalStorageKeys.REFRESH_TOKEN) ?? '';

type TAxiosLoginResponse = AxiosResponse<ICustomResponse<ILoginResponseData>>;
type TAxiosRegisterResponse = AxiosResponse<ICustomResponse<IRegisterData>>;

type TTokensObject = {
  newAccessToken: string;
  newRefreshToken: string;
};
class AuthService {
  private _guestAxios = axios.create({
    baseURL: envConfig.base_url,
  });
  private _decodeToken(token: string): ILoginData | null {
    try {
      const decoded = jwt_decode<ILoginData>(token);
      return decoded;
    } catch (e) {
      return null;
    }
  }

  /** SETTERS */
  setToken({ newAccessToken, newRefreshToken }: TTokensObject): void {
    if (!newAccessToken) localStorage.removeItem(ELocalStorageKeys.ACCESS_TOKEN);
    if (!newRefreshToken) localStorage.removeItem(ELocalStorageKeys.REFRESH_TOKEN);

    accessToken = newAccessToken;
    refreshToken = newRefreshToken;

    localStorage.setItem(ELocalStorageKeys.ACCESS_TOKEN, newAccessToken);
    localStorage.setItem(ELocalStorageKeys.REFRESH_TOKEN, newRefreshToken);
  }

  /** GETTERS */
  async getDecodedToken(): Promise<ILoginData | null> {
    const token = await this.getToken();
    if (!token) return null;
    return this._decodeToken(token);
  }

  async getToken(): Promise<string | null> {
    if (!this.hasExpired()) return accessToken; // will return null if not existed
    return await this.refreshToken();
  }

  async isLoggedIn(): Promise<boolean> {
    const token = await this.getToken();
    return !!token;
  }

  hasExpired(): boolean {
    if (!accessToken) return false; // invalid or missing is not "expired"
    const decodedToken = jwt_decode<ILoginData>(accessToken);

    if (!decodedToken?.exp) return true;

    const now = moment();
    const expiryDate = moment.unix(decodedToken.exp);

    return expiryDate.isSameOrBefore(now, 'minute');
  }

  /* API ENDPOINTS */
  public async login(obj: { email: string; password: string }): Promise<ILoginData> {
    const { data } = await this._guestAxios.post<string, TAxiosLoginResponse, unknown>(
      `${EAPI.AUTH}/public/login-email`,
      obj
    );

    const loginData = data.payload?.data as ILoginData;

    localStorage.setItem(ELocalStorageKeys.STARTUP_ID, loginData?.startup?._id);

    this.setToken({
      newAccessToken: loginData.accessToken,
      newRefreshToken: loginData.refreshToken,
    });

    return loginData;
  }

  /* --- --- --- */
  public async register(obj: IRegisterPayload): Promise<IRegisterData> {
    const { data } = await this._guestAxios.post<string, TAxiosRegisterResponse, unknown>(
      `${EAPI.AUTH}/public/signup-email`,
      obj
    );
    return data.payload?.data as IRegisterData;
  }

  public async verifyEmail(obj: { email: string; code: string }): Promise<ILoginResponseData> {
    const { data } = await this._guestAxios.post<string, TAxiosLoginResponse, unknown>(
      `${EAPI.AUTH}/public/verify-signup-email`,
      obj
    );

    const loginData = data.payload?.data as ILoginResponseData;

    localStorage.setItem(ELocalStorageKeys.STARTUP_ID, loginData?.startup?._id);
    this.setToken({
      newAccessToken: loginData.accessToken,
      newRefreshToken: loginData.refreshToken,
    });
    return loginData;
  }

  public async forgetPassword(obj: { email: string }): Promise<any> {
    const { data } = await this._guestAxios.post<
      string,
      AxiosResponse<ICustomResponse<IRegisterData>>,
      unknown
    >(`${EAPI.AUTH}/public/forget-password`, obj);
    return data;
  }

  public async verifyForgetEmail(obj: {
    email: string;
    code: string;
  }): Promise<IVerifyForgetEmailData> {
    const { data } = await this._guestAxios.post<
      string,
      AxiosResponse<ICustomResponse<IVerifyForgetEmailData>>,
      unknown
    >(`${EAPI.AUTH}/public/verify-forget-password-email`, obj);
    return data.payload?.data as IVerifyForgetEmailData;
  }

  public async resetPassword(obj: { accessToken: string; newPassword: string }): Promise<any> {
    const { data } = await this._guestAxios.post<
      string,
      AxiosResponse<ICustomResponse<any>>,
      unknown
    >(`${EAPI.AUTH}/private-auth/reset-password`, obj);
    return data;
  }

  /* METHODS */
  public logout(): void {
    this.setToken({ newAccessToken: '', newRefreshToken: '' });
    localStorage.removeItem(ELocalStorageKeys.STARTUP_ID);
    localStorage.removeItem(ELocalStorageKeys.FUNDER_USER);
  }

  async refreshToken(): Promise<string | null> {
    if (!this.hasExpired()) return refreshToken; //redundant as it is checked before in "isLoggedIn", but in case of called separatelly

    try {
      const loginData = await this._guestAxios
        .post<any, TAxiosLoginResponse, any>(`${EAPI.AUTH}/private-auth/refresh-token`, null, {
          headers: {
            Authorization: `Bearer ${refreshToken}`,
          },
        })
        .then(({ data }) => data.payload?.data as ILoginData);

      this.setToken({
        newAccessToken: loginData.accessToken,
        newRefreshToken: loginData.refreshToken,
      });

      return loginData.accessToken;
    } catch (e) {
      this.logout();
      return null;
    }
  }

  public async uploadProfileImage(file: File): Promise<any> {
    const { name: filename, type: fileType } = file;
    // getting the required link from our server (with our auth)
    const { data } = await api.get(`${EAPI.USER}/pre-signed-url/image`, {
      params: { filename },
    });

    const preSignedURL = data?.payload?.data?.preSignedUrl;
    const cloudURL = data?.payload?.data?.cloudFrontUrl;

    // put the image to aws service (without our auth)
    const putPreSignedUrl = await axios.put(preSignedURL, file, {
      headers: { 'Content-Type': fileType },
    });

    return cloudURL;
  }

  public async createStartup(body: { name: object; logoPictureUrl: string }): Promise<any> {
    const { data } = await api.post(EAPI.STARTUPS, body);

    return data;
  }

  public async editStartup(
    startupId: string,
    body: { name: object; logoPictureUrl?: string }
  ): Promise<any> {
    Object.keys(body).forEach((key) => {
      if (body[key] === null) {
        delete body[key];
      }
    });
    const { data } = await api.patch(`${EAPI.STARTUPS}/${startupId}`, body);

    return data;
  }

  /* API SCHEMAS */
  public loginSchema = Yup.object().shape({
    password: Yup.string()
      .min(8, 'Password must be at least 8 characters')
      .required('Password is required'),
    email: Yup.string().email('Please enter a valid email').required('Email cannot be empty'),
  });

  /* --- --- --- */
  public registerSchema = Yup.object().shape({
    email: Yup.string()
      .email('Please enter a valid email')
      .nonNullable()
      .required('Email is required'),
    password: Yup.string()
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\da-zA-Z]).{8,}$/,
        'Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and one special case Character'
      )
      .required('Password is required'),
    confirmPassword: Yup.string().oneOf([Yup.ref('password')], 'Passwords must match'),
  });

  public resetPasswordSchema = Yup.object().shape({
    password: Yup.string()
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\da-zA-Z]).{8,}$/,
        'Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and one special case Character'
      )
      .required('Password is required'),
    confirmPassword: Yup.string().oneOf([Yup.ref('password')], 'Passwords must match'),
  });

  public forgotPasswordSchema = Yup.object().shape({
    email: Yup.string().email().nonNullable().required('Email is required'),
  });

  /* API FIELDS */
  public loginFormFields: IFormField[] = [
    {
      name: 'email',
      title: 'Corporate email',
      placeholder: 'Ex, Company or business email.',
    },
    {
      name: 'password',
      title: 'Password',
      placeholder: 'Enter your password',
      type: 'password',
    },
  ];

  /* --- --- --- */
  public registerFormFields: IFormField[] = [
    {
      name: 'email',
      title: 'Corporate email',
      placeholder: 'Ex, Company or business email.',
    },
    {
      name: 'password',
      title: 'Password',
      placeholder: 'Enter your password',
      type: 'password',
    },
    {
      name: 'confirmPassword',
      title: 'Confirm Password',
      placeholder: 'Enter your password',
      type: 'password',
    },
  ];

  public forgotPassowrd: IFormField[] = [
    {
      name: 'email',
      title: 'Email',
      placeholder: 'Enter the Email',
      type: 'email',
    },
  ];

  public resetPassowrdFields: IFormField[] = [
    {
      name: 'password',
      title: 'Password',
      placeholder: 'Enter your password',
      type: 'password',
      required: true,
    },
    {
      name: 'confirmPassword',
      title: 'Confirm Password',
      placeholder: 'Enter your password',
      type: 'password',
      required: true,
    },
  ];
}

export default Object.freeze(new AuthService());
