import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from "react-native";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { firebase_auth } from "../firebaseConfig";

export default function SignUpScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Sign - up function
  const handleSignUp = async () => {
    try {
      await createUserWithEmailAndPassword(firebase_auth, email, password);
      Alert.alert("Success", "Account created successfully!");
      navigation.replace("SetName");
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Welcome To Memory Mate!</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
    
      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={handleSignUp}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.signUpText}> Already have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate("SignIn")}>
          <Text style={styles.link}>Sign In</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingTop: 100,
    backgroundColor: "#f2f2f2",
  },
  header: {
    fontSize: 30,
    fontWeight: 'bold',
    paddingRight: 90,
    marginBottom: 100,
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
  buttonContainer: {
    marginTop: 10,
    marginBottom: 20,
    backgroundColor: '#d15400',
    borderRadius: 10,
    padding: 20,
  },
  buttonText: {
    fontSize: 20,
    color: 'white',
    textAlign: 'center',
  },
  textContainer: {
    alignItems: "center", // Center-aligns the text with container
    marginTop: 20, // Adds space above the text container
  },
  signInText: {
    fontSize: 15,
    color: "#333", 
    marginBottom: 7, // Space between this text and the link
  },
  link: {
    fontSize: 15,
    color: "#d15400", 
    textDecorationLine: "underline",
    fontWeight: "bold",
  },
});
