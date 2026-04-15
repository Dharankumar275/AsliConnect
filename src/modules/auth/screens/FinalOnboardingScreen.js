import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
  Image,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Feather';
import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';

const SuccessScreen = () => {
  const navigation = useNavigation();
  const {kycData} = useSelector(state => state.auth);

  const handleContinue = () => {
    navigation.navigate('FinalOnboarding');
  };

  return (
    <View style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.headerWrapper}>
        <ImageBackground style={styles.header} resizeMode="cover">
          
          <LinearGradient
            colors={['rgba(91,157,249,0.5)', 'rgba(30,60,114,0.9)']}
            style={styles.overlay}
          />

          <View style={styles.iconWrapper}>
            <Icon name="check" size={32} color="#4A6CF7" />
          </View>

          <Text style={styles.title}>Welcome Aboard!</Text>
          <Text style={styles.subtitle}>
            Choose a unique username for your account
          </Text>

        </ImageBackground>
      </View>

      {/* CARD */}
      <View style={styles.card}>
        
        <View style={styles.usernameBox}>
          <Text style={styles.label}>Your Username</Text>
          <Text style={styles.username}>
            @{kycData?.username || 'user_name'}
          </Text>
        </View>

        <TouchableOpacity onPress={handleContinue} style={styles.buttonWrapper}>
          <LinearGradient
            colors={['#5B9DF9', '#1E3C72']}
            style={styles.button}>
            <Text style={styles.buttonText}>Complete Registration</Text>
          </LinearGradient>
        </TouchableOpacity>

        <Text style={styles.secureText}>
          Your data is secured and verified by Government of India
        </Text>

      </View>

      {/* FOOTER */}
      <View style={styles.footer}>
        <Text style={styles.brand}>The Asli Connect</Text>
        <Image
          source={require('../../../assets/images/logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>

    </View>
  );
};

export default SuccessScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },

  /* HEADER */
  headerWrapper: {
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    overflow: 'hidden',
  },

  header: {
    height: 350,
    justifyContent: 'flex-end',
    paddingHorizontal: 25,
    paddingBottom: 130,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
  },

  iconWrapper: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 10,
    elevation: 5,
  },

  title: {
    color: '#fff',
    fontSize: 30,
    fontWeight: '700',
    textAlign: 'center',
  },

  subtitle: {
    color: '#fff',
    marginTop: 10,
    fontSize: 18,
    textAlign: 'center',
  },

  /* CARD */
  card: {
    backgroundColor: '#f2f2f2',
    marginTop: -70,
    marginHorizontal: 16,
    borderRadius: 32,
    paddingVertical: 40,
    paddingHorizontal: 22,
    alignItems: 'center',
    minHeight: 320,

    elevation: 18,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 15,
    shadowOffset: {width: 0, height: 8},
  },

  usernameBox: {
    width: '100%',
    paddingVertical: 24,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
    marginBottom: 25,
  },

  label: {
    color: '#555',
    fontSize: 16,
    marginBottom: 6,
  },

  username: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111',
  },

  buttonWrapper: {
    width: '100%',
    marginTop: 10,
  },

  button: {
    height: 56,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },

  secureText: {
    marginTop: 15,
    fontSize: 12,
    color: '#555',
    textAlign: 'center',
  },

  /* FOOTER */
  footer: {
    alignItems: 'center',
    marginTop: 80,
  },

  brand: {
    fontFamily: 'AguafinaScript-Regular',
    fontSize: 48,
    color: '#2b4ca3',
    textAlign: 'center',
    marginBottom: -5,
  },

  logo: {
    width: 90,
    height: 80,
    marginTop: -15,
  },
});