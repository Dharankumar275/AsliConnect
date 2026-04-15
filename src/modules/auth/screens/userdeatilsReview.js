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
import {useSelector} from 'react-redux';
import {useNavigation} from '@react-navigation/native';

const KycDetailsScreen = () => {
  const navigation = useNavigation();
  const {kycData} = useSelector(state => state.auth);

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.imageWrapper}>
        <ImageBackground style={styles.topSection} resizeMode="cover">

          <LinearGradient
            colors={['rgba(91,157,249,0.5)', 'rgba(30,60,114,0.9)']}
            style={styles.overlay}
          />

          {/* 🔥 FIXED: NO ABSOLUTE POSITION */}
          <View style={styles.headerContent}>
            <Text style={styles.title}>
              Details Retrieved Successfully
            </Text>

            <Text style={styles.subtitle}>
              Please verify your information
            </Text>
          </View>

        </ImageBackground>
      </View>

      {/* CARD */}
      <View style={styles.card}>

        {/* PROFILE IMAGE */}
        <Image
          source={{uri: kycData?.photo}}
          style={styles.avatar}
        />

        {/* NAME */}
        <Text style={styles.label}>Full Name</Text>
        <View style={styles.inputBox}>
          <Text style={styles.valueText}>
            {kycData?.name || 'N/A'}
          </Text>
        </View>

        {/* DOB */}
        <Text style={styles.label}>Date Of Birth</Text>
        <View style={styles.inputBox}>
          <Text style={styles.valueText}>
            {kycData?.dob || 'N/A'}
          </Text>
        </View>

        {/* PHONE */}
        <Text style={styles.label}>Phone</Text>
        <View style={styles.inputBox}>
          <Text style={styles.valueText}>
            {kycData?.mobile || 'N/A'}
          </Text>
        </View>

        {/* ADDRESS */}
        <Text style={styles.label}>Address</Text>
        <View style={styles.inputBox}>
          <Text style={styles.valueText}>
            {kycData?.address || 'N/A'}
          </Text>
        </View>

        {/* BUTTON */}
        <TouchableOpacity
          style={styles.buttonWrapper}
          onPress={() => navigation.navigate('UsernameSetup')}>

          <LinearGradient
            colors={['#5B9DF9', '#1E3C72']}
            style={styles.button}>

            <Text style={styles.buttonText}>
              Continue To Username
            </Text>

          </LinearGradient>
        </TouchableOpacity>

      </View>
    </View>
  );
};

export default KycDetailsScreen;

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
    paddingHorizontal: 18,
    paddingBottom: 180,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
  },

  headerContent: {
    justifyContent: 'flex-end',
  },

  title: {
    color: '#fff',
    fontSize: 25, 
    fontWeight: '800',
  },

  subtitle: {
    color: '#fff',
    marginTop: 6,
    fontSize: 16,
  },

  card: {
    backgroundColor: '#f2f2f2',
    marginTop: -120,
    marginHorizontal: 20,
    borderRadius: 30,
    padding: 20,
    elevation: 10,
    
  },

  avatar: {
    width: 85,
    height: 85,
    borderRadius: 42,
    alignSelf: 'center',
    marginBottom: 15,
  },

  label: {
    marginTop: 12,
    color: '#555',
    fontSize: 15,
  },

  inputBox: {
    backgroundColor: '#cfe7ed',
    padding: 12,
    borderRadius: 13,
    marginTop: 5,
  },

  valueText: {
    color: '#000', // 🔥 fix white text bug
    fontSize: 16,
  },

  buttonWrapper: {
    marginTop: 25,
  },

  button: {
    height: 55,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 15,
  },
});