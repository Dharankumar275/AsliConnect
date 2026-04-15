import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

import {useDispatch, useSelector} from 'react-redux';
import {loginRequest} from '../redux/authSlice';
import {useNavigation} from '@react-navigation/native';

const LoginScreen = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const dispatch = useDispatch();
  const navigation = useNavigation();

  const {token} = useSelector(state => state.auth);

  //  Navigate after login
  useEffect(() => {
    if (token) {
      navigation.navigate('Kyc');
    }
  }, [token]);

  const handleLogin = () => {
    if (!username || !password) {
      console.log('Enter all fields');
      return;
    }

    dispatch(
      loginRequest({
        username,
        password,
      }),
    );
  };

  return (
    <View style={styles.container}>

      {/* CURVED IMAGE HEADER */}
      <View style={styles.imageWrapper}>
        <ImageBackground
          source={require('../../../assets/images/bg.png')}
          style={styles.topSection}
          resizeMode="cover">

          {/* GRADIENT OVERLAY */}
          <LinearGradient
            colors={[
              'rgba(91,157,249,0.5)',
              'rgba(30,60,114,0.85)',
            ]}
            style={styles.imageOverlay}
          />

          <Text style={styles.title}>Welcome Back !</Text>
        </ImageBackground>
      </View>

      {/* 🔳 FLOATING CARD */}
      <View style={styles.card}>

        {/* Username */}
        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter Here"
          placeholderTextColor="#6b9ea8"
          value={username}
          onChangeText={setUsername}
        />

        {/* Password */}
        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordWrapper}>
          <TextInput
            style={styles.passwordInput}
            placeholder="Enter Here"
            placeholderTextColor="#6b9ea8"
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword}
          />

          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Icon
              name={showPassword ? 'eye-off' : 'eye'}
              size={20}
              color="#333"
            />
          </TouchableOpacity>
        </View>

        {/* Row */}
        <View style={styles.row}>
          <Text>○ Remember me</Text>
          <Text>Forgot password?</Text>
        </View>

        {/* Button */}
        <TouchableOpacity style={styles.buttonWrapper} onPress={handleLogin}>
          <LinearGradient
            colors={['#5B9DF9', '#1E3C72']}
            style={styles.button}>
            <Text style={styles.buttonText}>Login</Text>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.registerText}>Register Now ?</Text>

      </View>
    </View>
  );
};

export default LoginScreen;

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
    paddingBottom: 120,
  },

  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
  },

  title: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '700',
    marginBottom: 90,
  },

  card: {
    backgroundColor: '#f2f2f2',
    marginTop: -110,
    marginHorizontal: 20,
    borderRadius: 30,
    padding: 20,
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
    height: 52,
    borderRadius: 12,
    backgroundColor: '#cfe7ed',
    paddingHorizontal: 15,
  },

  passwordWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#cfe7ed',
    borderRadius: 12,
    paddingHorizontal: 10,
    height: 52,
  },

  passwordInput: {
    flex: 1,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },

  buttonWrapper: {
    marginTop: 25,
  },

  button: {
    height: 56,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 16,
  },

  registerText: {
    marginTop: 15,
    textAlign: 'center',
    color: '#5B9DF9',
  },
});