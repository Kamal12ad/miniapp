import { createSlice } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isLoggedIn: false,
    user: null,
    mobileNumber: null,
    isOffline: false,
  },
  reducers: {
    login: (state, action) => {
      state.isLoggedIn = true;
      state.user = action.payload;
      AsyncStorage.setItem('isLoggedIn', 'true');
      AsyncStorage.setItem('user', JSON.stringify(action.payload));
    },
    logout: state => {
      state.isLoggedIn = false;
      state.user = null;
      state.mobileNumber = null;
      AsyncStorage.removeItem('isLoggedIn');
      AsyncStorage.removeItem('user');
    },
    setMobileNumber: (state, action) => {
      state.mobileNumber = action.payload;
    },
    setOfflineStatus: (state, action) => {
      state.isOffline = action.payload;
    },
  },
});

export const { login, logout, setMobileNumber, setOfflineStatus } =
  authSlice.actions;
export default authSlice.reducer;
