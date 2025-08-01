import React, { useEffect } from "react";
import { Image, View, Text, StyleSheet} from "react-native";

export default function SplashScreen({ navigation }) {
  useEffect(() => {
    // Navigate to SignInScreen after 3 seconds
    const timer = setTimeout(() => {
      navigation.replace("Welcome");
    }, 3000);

    return () => clearTimeout(timer); // Clean up the timer on unmount
  }, [navigation]);

  return (
    <View style={styles.container}>
      <Image source={require("../../assets/logowhitebg.png")} style={styles.logo} />
      <Text style={styles.appName}>MemoryMate</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EB563E",
  },
  logo: {
    width: 150,  
    height: 200,
    marginBottom: 20,
  },
  appName: {
    fontSize: 40,
    fontWeight: "bold",
    color: 'white',
  },
});
