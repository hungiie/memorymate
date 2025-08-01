
import React from "react";
import { View, Text, StyleSheet, Image, Button, TouchableOpacity } from "react-native";

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image source={require("../../assets/logo2.png")} style={styles.logo} />
      <Text style={styles.appName}>Memory Mate</Text>
      <Text style={styles.slogan}>Simple Notes For Every Moment</Text>
      <View style={styles.buttonContainer}>
        {/* Sign In Button */}
        <TouchableOpacity onPress={() => navigation.navigate("SignIn")} style={styles.button}>
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>

        {/* Sign Up Button */}
        <TouchableOpacity onPress={() => navigation.navigate("SignUp")} style={styles.button}>
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  logo: {
    width: 150,
    height: 200,
    marginBottom: 10,
  },
  appName: {
    fontSize: 40,
    fontWeight: "bold",
    color: '#d15400',
    marginBottom: 10,
  },
  slogan: {
    fontSize: 15,
    fontWeight: "light",
    color: "black",
    marginBottom: 30,
  }, 
  buttonContainer: {
    flexDirection: "column",
    justifyContent: "space-between",
    width: "65%",
    padding: 10,
  },
  button:{
    height: 60,
    justifyContent: 'center',
    marginTop: 10,
    marginBottom: 6,
    backgroundColor: '#d15400',
    borderRadius: 10,
    paddingVertical: 10,
  },
  buttonText: {
    fontSize: 24,
    color: 'white',
    textAlign: 'center',
  },
});
