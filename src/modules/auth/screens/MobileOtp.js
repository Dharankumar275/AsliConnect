import React, {useRef, useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import {useNavigation} from '@react-navigation/native';

const MobileOtpScreen = () => {
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const inputs = useRef([]);

  const navigation = useNavigation();

  // OTP INPUT
  const handleChange = (text, index) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < 5) {
      inputs.current[index + 1].focus();
    }
  };

  const handleBackspace = (key, index) => {
    if (key === 'Backspace' && index > 0 && !otp[index]) {
      inputs.current[index - 1].focus();
    }
  };

  // VERIFY
  const handleVerify = () => {
    const finalOtp = otp.join('');

    if (finalOtp.length !== 6) {
      console.log('Enter full OTP');
      return;
    }

    // next screen
    navigation.navigate('KycDetails');
  };

  return (
    <View style={styles.container}>

      {/*  HEADER */}
      <View style={styles.imageWrapper}>
        <ImageBackground
          
          style={styles.topSection}
          resizeMode="cover">

          <LinearGradient
            colors={[
              'rgba(91,157,249,0.5)',
              'rgba(30,60,114,0.9)',
            ]}
            style={styles.overlay}
          />

          <Text style={styles.title}>OTP</Text>

          <Text style={styles.subtitle}>
          We'Ve sent a 6-digit code sent to your registered mobile
          </Text>

        </ImageBackground>
      </View>

      {/* 🔳 CARD */}
      <View style={styles.card}>

        {/* OTP INPUT */}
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
        <TouchableOpacity style={styles.buttonWrapper} onPress={handleVerify}>
          <LinearGradient
            colors={['#5B9DF9', '#1E3C72']}
            style={styles.button}>
            <Text style={styles.buttonText}>Verify & Continue</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* RESEND */}
        <Text style={styles.resend}>Resend OTP</Text>

      </View>
    </View>
  );
};

export default MobileOtpScreen;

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
    paddingHorizontal: 15,
    paddingBottom: 180,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
  },

  title: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '700',
  },

  subtitle: {
    color: '#fff',
    marginTop: 10,
    fontSize: 14,
  },

  card: {
    backgroundColor: '#f2f2f2',
    marginTop: -110,
    marginHorizontal: 20,
    borderRadius: 30,
    padding: 20,
    alignItems: 'center',
    elevation: 12,
    minHeight: 250,
  },

  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
    marginTop: 18,
    color: '#555',
    fontSize: 16,
  },
});