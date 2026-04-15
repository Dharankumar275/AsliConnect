import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  ImageBackground,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Feather';
import {useDispatch, useSelector} from 'react-redux';
import {registerRequest} from '../redux/authSlice';
import {useNavigation} from '@react-navigation/native';
//import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';

const RegisterScreen = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const {email: registeredEmail} = useSelector(state => state.auth);

  //  UI STATES
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  //  FORM STATES
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [error, setError] = useState('');

  //  NAVIGATION AFTER SUCCESS
  useEffect(() => {
    if (registeredEmail) {
      navigation.navigate('Otp');
    }
  }, [registeredEmail]);

  //  VALIDATION FUNCTIONS
  //const isValidEmail = email => {
 //   return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
 // }; 

 // const isValidPhone = phone => {
 //   return /^[0-9]{10}$/.test(phone);
 // };

 const handleRegister = () => {
    //  BASIC VALIDATION
   // if (!email || !mobile || !name || !password || !confirmPassword) {
   //   setError('All fields are required');
    //  return;
   // }

    //  EMAIL VALIDATION
   // if (!isValidEmail(email)) {
    //  setError('Enter a valid email address');
    //  return;
   // }

    //  PHONE VALIDATION
   // if (!isValidPhone(mobile)) {
   //   setError('Mobile number must be 10 digits');
   //   return;
   // }

    //  PASSWORD MATCH
   // if (password !== confirmPassword) {
    //  setError('Passwords do not match');
    //  return;
   // }

    setError('');

    dispatch(
      registerRequest({
        email,
        mobile,
        name,
        password,
      }),
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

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

          <Text style={styles.title}>Welcome Back!</Text>
        </ImageBackground>
      </View>

      {/* CARD */}
      <View style={styles.card}>
        <ScrollView showsVerticalScrollIndicator={false}>

          {/* EMAIL */}
          <Text style={styles.label}>E-mail</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Here"
            placeholderTextColor="#6b9ea8"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          {/*  FUTURE: Real-time email validation */}
          {/* onChangeText={(text) => {
                setEmail(text);
                if (!isValidEmail(text)) {
                  setError('Invalid email');
                }
          }} */}

          {/* PHONE */}
          <Text style={styles.label}>Mobile Number</Text>
          <View style={styles.phoneContainer}>
            <View style={styles.codeBox}>
              <Text style={styles.codeText}>+91</Text>
            </View>

            <TextInput
              style={styles.phoneInput}
              placeholder="Enter Here"
              placeholderTextColor="#6b9ea8"
              keyboardType="number-pad"
              value={mobile}
              onChangeText={text => {
                //  Allow only numbers
                const cleaned = text.replace(/[^0-9]/g, '');
                setMobile(cleaned);
              }}
              maxLength={10} //  restrict length
            />
          </View>

          {/* NAME */}
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter Here"
            placeholderTextColor="#6b9ea8"
            value={name}
            onChangeText={setName}
          />

          {/* PASSWORD */}
          <Text style={styles.label}>Password</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Enter Here"
              placeholderTextColor="#6b9ea8"
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity onPress={() => setShowPassword(prev => !prev)}>
              <Icon
                name={showPassword ? 'eye-off' : 'eye'}
                size={15}
                color="#333"
              />
            </TouchableOpacity>
          </View>

          {/* CONFIRM PASSWORD */}
          <Text style={styles.label}>Confirm Password</Text>
          <View style={styles.passwordContainer}>
            <TextInput
              style={styles.passwordInput}
              placeholder="Enter Here"
              placeholderTextColor="#6b9ea8"
              secureTextEntry={!showConfirm}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
            />

            <TouchableOpacity onPress={() => setShowConfirm(prev => !prev)}>
              <Icon
                name={showConfirm ? 'eye-off' : 'eye'}
                size={15}
                color="#333"
              />
            </TouchableOpacity>
          </View>

          {/* ERROR */}
          {!!error && <Text style={styles.errorText}>{error}</Text>}

          {/* BUTTON */}
          <TouchableOpacity
            style={styles.buttonWrapper}
            onPress={handleRegister}>
            <LinearGradient
              colors={['#5B9DF9', '#1E3C72']}
              style={styles.button}>
              <Text style={styles.buttonText}>Register</Text>
            </LinearGradient>
          </TouchableOpacity>

        </ScrollView>
      </View>
    </View>
  );
};

export default RegisterScreen;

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
    height: 320,
    justifyContent: 'flex-end',
    paddingHorizontal: 18,
    paddingBottom: 200,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
  },

  title: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '700',
  },

  card: {
    backgroundColor: '#f2f2f2',
    marginTop: -80,
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 30,
    paddingVertical: 24,
    paddingHorizontal: 20,
    elevation: 12,
  },

  label: {
    marginTop: 18,
    marginBottom: 6,
    fontSize: 14,
    color: '#2f4f4f',
    fontWeight: '500',
  },

  input: {
    backgroundColor: '#cfe7ed',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 52,
    color: '#000',
  },

  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  codeBox: {
    backgroundColor: '#cfe7ed',
    paddingHorizontal: 12,
    height: 52,
    justifyContent: 'center',
    borderTopLeftRadius: 12,
    borderBottomLeftRadius: 12,
  },

  codeText: {
    fontWeight: '600',
  },

  phoneInput: {
    flex: 1,
    backgroundColor: '#cfe7ed',
    height: 52,
    paddingHorizontal: 10,
    borderTopRightRadius: 12,
    borderBottomRightRadius: 12,
    color: '#000',
  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#cfe7ed',
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 52,
  },

  passwordInput: {
    flex: 1,
    color: '#000',
  },

  errorText: {
    color: 'red',
    marginTop: 10,
    fontSize: 13,
  },

  buttonWrapper: {
    marginTop: 35,
  },

  button: {
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '700',
  },
});