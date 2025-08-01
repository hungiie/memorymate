import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SetNameScreen = ({ navigation }) => {
  const [name, setName] = useState('');

  const handleSaveName = async () => {
    if (name.trim()) {
      try {
        await AsyncStorage.setItem('@user_name', name);
        navigation.replace('Home'); // Navigate to HomeScreen
      } catch (e) {
        console.error("Failed to save name", e);
      }
    } else {
      alert("Please enter your name.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Hello, User!{'\n'}What is your name?</Text>
      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Enter your name"
      />
      <TouchableOpacity style={styles.button} onPress={handleSaveName}>
        <Text style={styles.buttonText}>Save Name</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#f2f2f2",
    flex: 1,
    justifyContent: 'center', // Center content vertically
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 40,
    textAlign: "left",
  },
  input: {
    height: 60,
    borderColor: "#ccc",
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 8,
    borderRadius: 4,
  },
  button: {
    backgroundColor: '#d15400',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center', // Center text horizontally
  },
  buttonText: {
    fontSize: 20,
    color: 'white',
    textAlign: 'center',
  },
});

export default SetNameScreen;
