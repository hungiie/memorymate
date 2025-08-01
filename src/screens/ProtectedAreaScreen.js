import { Button, StyleSheet, Text, View } from "react-native";
import { firebase_auth } from "../firebaseConfig";

export default function ProtectedAreaScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text>Protected Screen</Text>
      <Button onPress={() => firebase_auth.signOut()} title="Sign Out" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
