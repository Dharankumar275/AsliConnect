import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Feather';
import {useNavigation} from '@react-navigation/native';

const KycIntroScreen = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.imageWrapper}>
        <ImageBackground style={styles.topSection}>
          <LinearGradient
            colors={['rgba(91,157,249,0.6)', 'rgba(30,60,114,0.9)']}
            style={styles.overlay}
          />

          <Text style={styles.title}>KYC Verification</Text>
        </ImageBackground>
      </View>

      {/* BIG CARD (FIGMA STYLE) */}
      <View style={styles.card}>

        <Text style={styles.heading}>Aadhar Verification</Text>

        <Text style={styles.desc}>
          Complete your onboarding securely with Aadhaar authentication. This quick verification helps you create your unique digital identity and ensures a safe, trusted experience on our platform.
        </Text>

        {/* BUTTON (LIGHT STYLE + ICON) */}
        <TouchableOpacity
          style={styles.lightButton}
          onPress={() => navigation.navigate('AadhaarVerify')}>

          <Text style={styles.lightButtonText}>
            Aadhar Verification
          </Text>

          <View style={styles.iconCircle}>
            <Icon name="chevron-right" size={18} color="#fff" />
          </View>
        </TouchableOpacity>

        <Text style={styles.descBottom}>
          Once your Aadhaar is verified, your account will be activated instantly, giving you access to all features and services with complete security and confidence.
        </Text>

      </View>
    </View>
  );
};

export default KycIntroScreen;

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
    height: 330,
    justifyContent: 'flex-end',
    paddingHorizontal: 25,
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
    marginTop: -150,
    marginHorizontal: 16,
    borderRadius: 30,
    padding: 25,

    elevation: 14,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 15,
    shadowOffset: {width: 0, height: 8},
    minHeight: 520,
  },

  heading: {
    fontSize: 23,
    fontWeight: '700',
    color: '#222',
    marginBottom: 12,
  },

  desc: {
    fontSize: 16,
    color: '#444',
    lineHeight: 22,
    marginBottom: 20,
  },

  lightButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',

    backgroundColor: '#b9dbe3',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 60,
    marginBottom: 20,
  },

  lightButtonText: {
    fontSize: 20,
    color: '#1b2b34',
    fontWeight: '500',
  },

  iconCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#2e7d32',
    justifyContent: 'center',
    alignItems: 'center',
  },

  descBottom: {
    fontSize: 16,
    color: '#444',
    lineHeight: 22,
  },
});