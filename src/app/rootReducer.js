import {combineReducers} from '@reduxjs/toolkit';
import authReducer from '../modules/auth/redux/authSlice';
// later add more reducers

const rootReducer = combineReducers({
  auth: authReducer,
});

export default rootReducer;