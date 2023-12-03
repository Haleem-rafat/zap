import { getLocalStorageItem } from '@app/utils/local-storage';
import { ELocalStorageKeys } from '@constants/keys';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import authService from '@services/auth.service';
import { IUser } from '@servicesTypes/profile.types';

// Define initial values
const initialUser: IUser = {
  _id: '',
  email: '',
  startup: {
    _id: '',
    name: {
      en: '',
      ar: '',
    },
  },
};

// Load initial values from local storage
const initFundr = getLocalStorageItem(ELocalStorageKeys.FUNDER_USER);

const initStartupId = getLocalStorageItem(ELocalStorageKeys.STARTUP_ID);

const initialState: IUser = initFundr
  ? {
      ...initialUser,
      ...initFundr,
      startup: {
        ...initialUser.startup,
        ...initFundr.startup,
        _id: initFundr.startup?._id || initStartupId,
      },
    }
  : initialUser;

const authSlice = createSlice({
  initialState,
  name: 'auth',
  reducers: {
    login(state, action: PayloadAction<IUser>) {
      localStorage.setItem(ELocalStorageKeys.FUNDER_USER, JSON.stringify(action.payload));
      return { ...state, ...action.payload };
    },
    setStartup(state, action: PayloadAction<IUser['startup']>) {
      const updatedState = { ...state, startup: { ...state.startup, ...action.payload } };
      localStorage.setItem(ELocalStorageKeys.FUNDER_USER, JSON.stringify(updatedState));
      return updatedState;
    },
    logout(state) {
      authService.logout();
      state = { ...initialUser };
      return state;
    },
  },
});

// Selectors
export const selectAuth = (state: RootState): IUser => state.auth;

// Actions
export const { logout: logoutAction, login: loginAction, setStartup } = authSlice.actions;

export default authSlice.reducer;
