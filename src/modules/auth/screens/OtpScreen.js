import React, {useRef, useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import {useDispatch, useSelector} from 'react-redux';
import {verifyOtpRequest} from '../redux/authSlice';
import {useNavigation} from '@react-navigation/native';

const OTP_LENGTH = 6;

const OtpScreen = () => {
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(''));
  const inputs = useRef([]);

  const dispatch = useDispatch();
  const navigation = useNavigation();

  const {isOtpVerified} = useSelector(state => state.auth);

  //  Navigate after OTP success
  useEffect(() => {
    if (isOtpVerified) {
      navigation.navigate('Login');
    }
  }, [isOtpVerified]);

  //  Handle input change
  const handleChange = (text, index) => {
    const updatedOtp = [...otp];
    updatedOtp[index] = text;
    setOtp(updatedOtp);

    // Move to next input
    if (text && index < OTP_LENGTH - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  //  Handle backspace navigation
  const handleBackspace = (key, index) => {
    if (key === 'Backspace' && index > 0 && !otp[index]) {
      inputs.current[index - 1]?.focus();
    }
  };

  // Verify OTP
  const handleVerify = () => {
    const finalOtp = otp.join('');

    if (finalOtp.length !== OTP_LENGTH) {
      console.log('Enter full OTP');
      return;
    }

    dispatch(verifyOtpRequest({otp: finalOtp}));
  };

  //  FUTURE: Auto-submit when OTP complete
  /*
  useEffect(() => {
    const finalOtp = otp.join('');
    if (finalOtp.length === OTP_LENGTH) {
      handleVerify();
    }
  }, [otp]);
  */

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.imageWrapper}>
        <ImageBackground
          source={require('../../../assets/images/bg.png')}
          style={styles.topSection}
          resizeMode="cover">

          <LinearGradient
            colors={['rgba(91,157,249,0.5)', 'rgba(30,60,114,0.85)']}
            style={styles.overlay}
          />

          <Text style={styles.title}>OTP</Text>

          <Text style={styles.subtitle}>
            We’ve sent a 6-digit code to your mail ID
          </Text>

          <Text style={styles.timer}>Enter within 10 mins</Text>
        </ImageBackground>
      </View>

      {/* CARD */}
      <View style={styles.card}>

        {/* OTP INPUTS */}
        <View style={styles.otpContainer}>
          {otp.map((value, index) => (
            <TextInput
              key={index}
              style={styles.input}
              keyboardType="number-pad"
              maxLength={1}
              value={value}
              onChangeText={text => handleChange(text, index)}
              onKeyPress={({nativeEvent}) =>
                handleBackspace(nativeEvent.key, index)
              }
              ref={ref => (inputs.current[index] = ref)}
            />
          ))}
        </View>

        {/* BUTTON */}
        <TouchableOpacity
          style={styles.buttonWrapper}
          onPress={handleVerify}>
          <LinearGradient
            colors={['#5B9DF9', '#1E3C72']}
            style={styles.button}>
            <Text style={styles.buttonText}>Verify & Continue</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* RESEND */}
        <Text style={styles.resend}>Resend OTP</Text>

        {/*  FUTURE: Resend OTP API */}
        {/*
        <TouchableOpacity onPress={handleResend}>
          <Text style={styles.resend}>Resend OTP</Text>
        </TouchableOpacity>
        */}

      </View>
    </View>
  );
};

export default OtpScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },

  imageWrapper: {
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    overflow: 'hidden',
  },

  topSection: {
    height: 350,
    justifyContent: 'flex-end',
    paddingHorizontal: 20,
    paddingBottom: 160,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
  },

  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 10,
  },

  subtitle: {
    color: '#fff',
    fontSize: 16,
  },

  timer: {
    color: '#fff',
    marginTop: 20,
    fontSize: 16,
  },

  card: {
    backgroundColor: '#f2f2f2',
    marginTop: -80,
    marginHorizontal: 20,
    borderRadius: 30,
    padding: 20,
    alignItems: 'center',
    elevation: 12,
  },

  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 10,
  },

  input: {
    width: 48,
    height: 58,
    borderRadius: 12,
    backgroundColor: '#cfe7ed',
    textAlign: 'center',
    fontSize: 20,
    marginHorizontal: 4,
    color: '#000', //  fix white text issue
  },

  buttonWrapper: {
    marginTop: 30,
    width: '100%',
  },

  button: {
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '700',
  },

  resend: {
    marginTop: 15,
    color: '#555',
    fontSize: 17,
  },
});