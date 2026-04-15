import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';
import {useDispatch, useSelector} from 'react-redux';
import {setKycData} from '../redux/authSlice';

const AadhaarVerifyScreen = () => {
  const [aadhaar, setAadhaar] = useState('');
  const [error, setError] = useState('');

  const navigation = useNavigation();
  const dispatch = useDispatch();

  //  get previous data (name + mobile)
  const {kycData} = useSelector(state => state.auth);

  const formatAadhaar = (text) => {
    const cleaned = text.replace(/\D/g, '').slice(0, 12);
    const formatted = cleaned.replace(/(.{4})/g, '$1 ').trim();
    setAadhaar(formatted);

    if (error) setError('');
  };

  const handleContinue = () => {
    const clean = aadhaar.replace(/\s/g, '');

    if (clean.length !== 12) {
      setError('Please enter valid 12-digit Aadhaar');
      return;
    }

    setError('');

    //  Aadhaar API MOCK DATA
    const aadhaarData = {
      dob: '22/8/1998',
      address: '123, MG Road, Bengaluru, Karnataka - 560001',
      photo: 'https://randomuser.me/api/portraits/men/1.jpg',
    };

    //  MERGE OLD + NEW DATA
    dispatch(
      setKycData({
        ...kycData,        // previous (name, mobile)
        ...aadhaarData,    // new (dob, address)
      }),
    );

    //  NEXT SCREEN
    navigation.navigate('MobileOtp');
  };

  const isValid = aadhaar.replace(/\s/g, '').length === 12;

  return (
    <View style={styles.container}>

      {/* HEADER */}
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

          <Text style={styles.title}>
            Secure Digital Identity{'\n'}Verification
          </Text>

          <Text style={styles.subtitle}>
            Complete your onboarding with Aadhaar authentication and create your unique digital identity
          </Text>

        </ImageBackground>
      </View>

      {/* CARD */}
      <View style={styles.card}>

        <View style={styles.iconWrapper}>
          <Icon name="user" size={28} color="#3b5edb" />
        </View>

        <Text style={styles.heading}>Aadhaar Verification</Text>

        <Text style={styles.desc}>
          Enter your 12-digit Aadhaar number to begin
        </Text>

        <TextInput
          style={styles.input}
          placeholder="XXXX XXXX XXXX"
          placeholderTextColor="#333"
          keyboardType="number-pad"
          value={aadhaar}
          onChangeText={formatAadhaar}
        />

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TouchableOpacity
          style={styles.buttonWrapper}
          onPress={handleContinue}
          disabled={!isValid}> 

          <LinearGradient
            colors={
              isValid
                ? ['#5B9DF9', '#1E3C72']
                : ['#ccc', '#999']
            }
            style={styles.button}>

            <Text style={styles.buttonText}>Continue</Text>

          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.secureText}>
          Your Aadhaar data is encrypted and secure processed
        </Text>

      </View>
    </View>
  );
};

export default AadhaarVerifyScreen;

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
    height: 370,
    justifyContent: 'flex-end',
    paddingHorizontal: 15,
    paddingBottom: 170,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
  },

  title: {
    color: '#fff',
    fontSize: 26,
    fontWeight: '700',
    lineHeight: 34,
  },

  subtitle: {
    color: '#fff',
    marginTop: 10,
    fontSize: 14,
    lineHeight: 20,
  },

  card: {
    backgroundColor: '#f2f2f2',
    marginTop: -110,
    marginHorizontal: 20,
    borderRadius: 30,
    padding: 25,
    alignItems: 'center',
    elevation: 12,
    minHeight: 450,
  },

  iconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 20,
    backgroundColor: '#e6ecff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },

  heading: {
    fontSize: 30,
    fontWeight: '500',
    marginTop: 20,
    color: 'black'
  
  },

  desc: {
    fontSize: 16,
    color: '#555',
    marginBottom: 20,
  },

  input: {
    width: '100%',
    height: 55,
    borderRadius: 12,
    backgroundColor: '#cfe7ed',
    textAlign: 'center',
    fontSize: 18,
    letterSpacing: 2,
    marginTop: 20,
  },

  error: {
    color: 'red',
    marginTop: 8,
    fontSize: 12,
  },

  buttonWrapper: {
    marginTop: 30,
    width: '100%',
  },

  button: {
    height: 55,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },

  secureText: {
    marginTop: 25,
    fontSize: 13,
    color: 'green',
    textAlign: 'center',
  },
});