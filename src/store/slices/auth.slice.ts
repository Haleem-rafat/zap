import { getLocalStorageItem } from '@app/utils/local-storage';
import { ELocalStorageKeys } from '@constants/keys';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import authService from '@services/auth.service';

// Define initial values
const initialUser = {
  profilePictureUrl: null,
};

// Load initial values from local storage
const zapUser = getLocalStorageItem(ELocalStorageKeys.ZAD_USER);

const initialState: any = zapUser
  ? {
      ...initialUser,
      ...zapUser,
    }
  : initialUser;

const authSlice = createSlice({
  initialState,
  name: 'auth',
  reducers: {
    login(state, action: PayloadAction<any>) {
      localStorage.setItem(ELocalStorageKeys.ZAD_USER, JSON.stringify(action.payload));
      return { ...state, ...action.payload };
    },

    logout(state) {
      authService.logout();
      state = { ...initialUser };
      return state;
    },
  },
});

// Selectors
export const selectAuth = (state: RootState) => state.auth;

// Actions
export const { logout: logoutAction, login: loginAction } = authSlice.actions;

export default authSlice.reducer;
