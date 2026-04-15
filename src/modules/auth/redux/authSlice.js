import {createSlice} from '@reduxjs/toolkit';

const initialState = {
  isLoading: false,
  user: null,
  token: null,

  email: '',
  mobile: '',

  emailVerified: false,
  mobileVerified: false,

  isOtpVerified: false, //

  kycData: null,
  kycStatus: 'idle',

  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {

    //  REGISTER
    registerRequest: (state, action) => {
      state.isLoading = true;
    },
    registerSuccess: (state, action) => {
      state.isLoading = false;
      state.email = action.payload.email;
      state.mobile = action.payload.mobile;
       state.kycData = {
    ...state.kycData,
    name: action.payload.name,
    mobile: action.payload.mobile,
  };
    },
    registerFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    //  LOGIN
    loginRequest: state => {
      state.isLoading = true;
    },
    loginSuccess: (state, action) => {
      state.isLoading = false;
      state.token = action.payload.token;
    },
    loginFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    //  OTP VERIFY 
    verifyOtpRequest: (state, action) => {
      state.isLoading = true;
    },

    verifyOtpSuccess: (state, action) => {
      state.isLoading = false;
      state.isOtpVerified = true;
    },

    verifyOtpFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // EMAIL / MOBILE VERIFY
    verifyEmailOtpSuccess: state => {
      state.emailVerified = true;
    },

    verifyMobileOtpSuccess: state => {
      state.mobileVerified = true;
    },

    // Login

    loginRequest: state => {
  state.isLoading = true;
},

loginSuccess: (state, action) => {
  state.isLoading = false;
  state.token = action.payload.token;
},

loginFailure: (state, action) => {
  state.isLoading = false;
  state.error = action.payload;
},

    // KYC
    setKycData: (state, action) => {
      state.kycData = action.payload;
      state.kycStatus = 'completed';
    },
  },
});

export const {
  registerRequest,
  registerSuccess,
  registerFailure,

  loginRequest,
  loginSuccess,
  loginFailure,

  verifyOtpRequest,
  verifyOtpSuccess,
  verifyOtpFailure,

  setKycData,
} = authSlice.actions;

export default authSlice.reducer;