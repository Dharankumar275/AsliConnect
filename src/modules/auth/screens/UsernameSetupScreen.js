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
import {useDispatch, useSelector} from 'react-redux';
import {setKycData} from '../redux/authSlice';
import {useNavigation} from '@react-navigation/native';

const UsernameSetupScreen = () => {
  const [username, setUsername] = useState('');

  const dispatch = useDispatch();
  const navigation = useNavigation();
  const {kycData} = useSelector(state => state.auth);

  const handleContinue = () => {
    if (!username || username.length < 3) {
      console.log('Invalid username');
      return;
    }

    dispatch(
      setKycData({
        ...kycData,
        username: username.toLowerCase(),
      }),
    );

    navigation.navigate('FinalOnboarding');
  };

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.imageWrapper}>
        <ImageBackground style={styles.topSection} resizeMode="cover">

          <LinearGradient
            colors={['rgba(91,157,249,0.5)', 'rgba(30,60,114,0.9)']}
            style={styles.overlay}
          />

          <Text style={styles.title}>Create Your Username</Text>

          <Text style={styles.subtitle}>
            Choose a unique username for your account
          </Text>

        </ImageBackground>
      </View>

      {/* CARD */}
      <View style={styles.card}>

        <Text style={styles.label}>User Name</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter here..."
          placeholderTextColor="#777"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
        />

        {/* RULES */}
        <View style={styles.rules}>
          <Text style={styles.ruleText}>• 3-20 characters long</Text>
          <Text style={styles.ruleText}>
            • Only lowercase letters, numbers, and underscores
          </Text>
          <Text style={styles.ruleText}>• Cannot be changed later</Text>
        </View>

        {/* BUTTON */}
        <TouchableOpacity
          style={styles.buttonWrapper}
          onPress={handleContinue}>

          <LinearGradient
            colors={['#5B9DF9', '#1E3C72']}
            style={styles.button}>

            <Text style={styles.buttonText}>
              Complete Registration
            </Text>

          </LinearGradient>
        </TouchableOpacity>

      </View>
    </View>
  );
};

export default UsernameSetupScreen;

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
    paddingHorizontal: 25,
    paddingBottom: 180,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
  },

  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
  },

  subtitle: {
    color: '#fff',
    marginTop: 8,
    fontSize: 14,
  },

  card: {
    backgroundColor: '#f2f2f2',
    marginTop: -110,
    marginHorizontal: 20,
    borderRadius: 40,
    padding: 22,
    elevation: 12,
    minHeight: 320,
  },

  label: {
    color: '#555',
    marginBottom: 8,
    fontSize: 15,
  },

  input: {
    height: 55,
    borderRadius: 12,
    backgroundColor: '#cfe7ed',
    paddingHorizontal: 15,
    color: '#000', 
  },

  rules: {
    marginTop: 15,
  },

  ruleText: {
    fontSize: 14,
    color: '#444',
    marginBottom: 5,
    fontWeight: 700,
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
    fontSize: 20,
    fontWeight: '700',
  },
});