import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import RegisterScreen from '../modules/auth/screens/RegisterScreen';
import OtpScreen from '../modules/auth/screens/OtpScreen';
import KycIntroScreen from '../modules/auth/screens/KycIntroScreen';
import LoginScreen from '../modules/auth/screens/LoginScreen';
import AadhaarVerify from '../modules/auth/screens/AadhaarVerify';
import MobileOtp from '../modules/auth/screens/MobileOtp';
import userdeatilsReview from '../modules/auth/screens/userdeatilsReview';
import UsernameSetupScreen from '../modules/auth/screens/UsernameSetupScreen';
import FinalOnboardingScreen from '../modules/auth/screens/FinalOnboardingScreen';



const Stack = createNativeStackNavigator();

const AuthNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Otp" component={OtpScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Kyc" component={KycIntroScreen} />
      <Stack.Screen name="AadhaarVerify" component={AadhaarVerify} />
      <Stack.Screen name="MobileOtp" component={MobileOtp} />
      <Stack.Screen name="KycDetails" component={userdeatilsReview} />
      <Stack.Screen name="UsernameSetup" component={UsernameSetupScreen} />
      <Stack.Screen name="FinalOnboarding" component={FinalOnboardingScreen} />
    </Stack.Navigator>
  );
};

export default AuthNavigator;