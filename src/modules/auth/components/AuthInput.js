import React from 'react';
import {TextInput, StyleSheet, View} from 'react-native';

const AuthInput = ({value, onChangeText, placeholder, secureTextEntry}) => {
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
      />
    </View>
  );
};

export default AuthInput;

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
  },
  input: {
    backgroundColor: '#d9eef2',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 52,
  },
});