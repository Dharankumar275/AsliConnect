import {all} from 'redux-saga/effects';
import authSaga from '../modules/auth/redux/authSaga';

export default function* rootSaga() {
  yield all([
    authSaga(),
  ]);
}