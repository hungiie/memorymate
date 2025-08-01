import {signInWithEmailAndPassword} from "firebase/auth";
import React, { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { firebase_auth } from "../firebaseConfig";
import { useNavigation } from "@react-navigation/native";

export default function SignInScreen() {
  const navigation = useNavigation(); 
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Function to handle user sign-in
  const handleSignIn = async () => {
    try {
      await signInWithEmailAndPassword(firebase_auth, email, password);
      navigation.navigate("Home"); // Navigate to HomeScreen after successful sign-in
    } catch (error) {
      Alert.alert("Error", error.message); // Display an alert if an error occurs during sign-in
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Welcome back! Glad to see you again.</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry={true}
        value={password}
        onChangeText={setPassword}
      />

      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={handleSignIn}>
          <Text style={styles.buttonText}>Sign in</Text>
        </TouchableOpacity>
      </View>

  
      <View style={styles.textContainer}>
        <Text style={styles.signUpText}>Don't have an account?</Text>
        <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
          <Text style={styles.link}>Sign Up Now</Text>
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
    marginBottom: 75,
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
    fontSize: 24,
    color: 'white',
    textAlign: 'center',
  },
  footer: {
    marginTop: 20,
    textAlign: "center",
    color: "#888",
  },
  textContainer: {
    alignItems: "center", // Center-aligns the text within the container
    marginTop: 20, // Adds space above the text container
  },
  signUpText: {
    fontSize: 15,
    color: "#333", // Customize color if needed
    marginBottom: 7, // Space between this text and the link
  },
  link: {
    fontSize: 15,
    color: "#d15400", // Link color
    textDecorationLine: "underline",
    fontWeight: "bold",
  },

});
