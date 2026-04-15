import {call, put, takeLatest} from 'redux-saga/effects';
import {
  registerRequest,
  registerSuccess,
  registerFailure,
  loginRequest,
  loginSuccess,
  loginFailure,
  verifyOtpRequest,
  verifyOtpSuccess,
  verifyOtpFailure,
} from './authSlice';

import {registerApi, loginApi} from '../services/authApi';

//  REGISTER
function* handleRegister(action) {
  try {
    const response = yield call(registerApi, action.payload);

    yield put(
      registerSuccess({
        email: action.payload.email,
        mobile: action.payload.mobile,
        name: action.payload.name,
      }),
    );
  } catch (error) {
    yield put(registerFailure(error.message));
  }
}

//  LOGIN
function* handleLogin(action) {
  try {
    console.log('LOGIN DATA:', action.payload);

    yield new Promise(resolve => setTimeout(resolve, 1000));

    yield put(loginSuccess({token: 'fake_token_123'}));
  } catch (error) {
    yield put(loginFailure(error.message));
  }
}

//  OTP
function* handleOtp(action) {
  try {
    console.log('OTP:', action.payload);

    yield new Promise(resolve => setTimeout(resolve, 1000));

    yield put(verifyOtpSuccess());
  } catch (error) {
    yield put(verifyOtpFailure(error.message));
  }
}

//  MAIN WATCHER
export default function* authSaga() {
  yield takeLatest(registerRequest.type, handleRegister);
  yield takeLatest(loginRequest.type, handleLogin);
  yield takeLatest(verifyOtpRequest.type, handleOtp);
}