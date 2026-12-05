import { envConfig } from '@app/config';
import { EAPI } from '@constants/endpoints';
import { ELocalStorageKeys } from '@constants/keys';
import { ILoginData, ILoginResponseData, IRegisterData } from '@servicesTypes/auth.types';
import axios, { AxiosResponse } from 'axios';
import jwt_decode from 'jwt-decode';
import moment from 'moment';
import * as Yup from 'yup';
import { ICustomResponse, IFormField } from '../api-types';
import { withMocks } from '@/mocks';

let accessToken = localStorage.getItem(ELocalStorageKeys.ACCESS_TOKEN) ?? '';
let refreshToken = localStorage.getItem(ELocalStorageKeys.REFRESH_TOKEN) ?? '';

type TAxiosLoginResponse = AxiosResponse<ICustomResponse<ILoginResponseData>>;

type TTokensObject = {
  newAccessToken: string;
  newRefreshToken: string;
};
class AuthService {
  private _guestAxios = withMocks(
    axios.create({
      baseURL: envConfig.base_url,
      headers: {
        'x-api-version': '1',
      },
    })
  );
  private _decodeToken(token: string): ILoginData | null {
    try {
      const decoded = jwt_decode<ILoginData>(token);
      return decoded;
    } catch (e) {
      return null;
    }
  }

  /** SETTERS */
  async setToken({ newAccessToken, newRefreshToken }: TTokensObject) {
    if (!newAccessToken) localStorage.removeItem(ELocalStorageKeys.ACCESS_TOKEN);
    if (!newRefreshToken) localStorage.removeItem(ELocalStorageKeys.REFRESH_TOKEN);

    accessToken = newAccessToken;
    refreshToken = newRefreshToken;

    localStorage.setItem(ELocalStorageKeys.ACCESS_TOKEN, newAccessToken);
    localStorage.setItem(ELocalStorageKeys.REFRESH_TOKEN, newRefreshToken);

    const decoded = await this.getDecodedToken();
    if (decoded)
      localStorage.setItem(ELocalStorageKeys.PERMISSIONS, JSON.stringify(decoded?.permissions));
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
      EAPI.LOGIN,
      obj
    );

    const loginData = data.payload?.data as ILoginData;

    this.setToken({
      newAccessToken: loginData.accessToken,
      newRefreshToken: loginData.refreshToken,
    });

    return loginData;
  }

  /* --- --- --- */

  public async verifyEmail(obj: { email: string; code: string }): Promise<ILoginResponseData> {
    const { data } = await this._guestAxios.post<string, TAxiosLoginResponse, unknown>(
      EAPI.VERIFY_FORGET_PASSWORD_EMAIl,
      obj
    );

    const loginData = data.payload?.data as ILoginResponseData;

    this.setToken({
      newAccessToken: loginData.accessToken,
      newRefreshToken: loginData.refreshToken,
    });
    return loginData;
  }

  public async restPassword(obj: { newPassword: string; accessToken: string }) {
    const { data } = await this._guestAxios.post<string, TAxiosLoginResponse, unknown>(
      EAPI.RESET_PASSWORD,
      obj
    );
    return data;
  }

  public async forgetPassword(obj: { email: string }): Promise<any> {
    const { data } = await this._guestAxios.post<
      string,
      AxiosResponse<ICustomResponse<IRegisterData>>,
      unknown
    >(EAPI.FORGET_PASSWORD, obj);
    return data;
  }

  /* METHODS */
  public logout(): void {
    this.setToken({ newAccessToken: '', newRefreshToken: '' });
    localStorage.removeItem(ELocalStorageKeys.ZAD_USER);
    localStorage.removeItem(ELocalStorageKeys.PERMISSIONS);
  }

  async refreshToken(): Promise<string | null> {
    if (!this.hasExpired()) return refreshToken; //redundant as it is checked before in "isLoggedIn", but in case of called separatelly

    try {
      const loginData = await this._guestAxios
        .post<any, TAxiosLoginResponse, any>(EAPI.REFRESH_TOKEN, null, {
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

  /* API SCHEMAS */
  public loginSchema = Yup.object().shape({
    email: Yup.string()
      .trim()
      .email('Please enter a valid email')
      .required('Email cannot be empty'),
    password: Yup.string()
      .trim()
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\da-zA-Z]).{8,}$/,
        'Must Contain 8 Characters, One Uppercase, One Lowercase, One Number and one special case Character'
      )
      .required('Password is required'),
    rememberMe: Yup.boolean(),
  });

  public resetPasswordSchema = Yup.object().shape({
    newPassword: Yup.string()
      .trim()
      .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\da-zA-Z]).{8,}$/, '.')
      .required(''),
    confirmPassword: Yup.string().oneOf([Yup.ref('newPassword')], 'Passwords must match'),
  });

  public forgotPasswordSchema = Yup.object().shape({
    email: Yup.string().trim().email().nonNullable().required('Email is required'),
  });

  /* API FIELDS */
  public loginFormFields: IFormField[] = [
    {
      name: 'email',
      title: 'Email',
      placeholder: 'example@gmail.com',
    },
    {
      name: 'password',
      title: 'Password',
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
