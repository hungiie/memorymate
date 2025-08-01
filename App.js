import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { onAuthStateChanged } from "firebase/auth";
import React, { useEffect, useState } from "react";
import { firebase_auth } from "./src/firebaseConfig";
import SplashScreen from "./src/screens/SplashScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import SignInScreen from "./src/screens/SignInScreen";
import SignUpScreen from "./src/screens/SignUpScreen";
import SetNameScreen from './src/screens/SetNameScreen';
import ProtectedAreaScreen from "./src/screens/ProtectedAreaScreen";
import HomeScreen from "./src/screens/HomeScreen"; 
import SettingsScreen from "./src/screens/SettingsScreen"; 
import MapScreen from "./src/screens/MapScreen"; 
import CalendarScreen from "./src/screens/CalendarScreen"; 
import AddNewItemScreen from "./src/screens/AddNewItemScreen"; 
import AudioScreen from './src/screens/AudioScreen';

export default function App() {
  const [user, setUser] = useState(null); // Tracks the current user state
  const Stack = createNativeStackNavigator(); // Main stack navigator for navigation
  const ProtectedStack = createNativeStackNavigator();  // Separate stack for protected routes

  // Nested stack for protected screens
  function ProtectedLayout() {
    return (
      <ProtectedStack.Navigator>
        <ProtectedStack.Screen
          name="ProtectedAreaScreen"
          component={ProtectedAreaScreen}
        />
      </ProtectedStack.Navigator>
    );
  }

  // Effect to monitor authentication state changes
  useEffect(() => {
    onAuthStateChanged(firebase_auth, (user) => {
      console.log("user", user?.email); // Safely accessing user email
      setUser(user);
    });
  }, []);

  return (
      <NavigationContainer>
        <Stack.Navigator initialRouteName={user ? "Home" : "Splash"}>
          <Stack.Screen
            name="Splash"
            component={SplashScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Welcome"
            component={WelcomeScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen name="SignIn" component={SignInScreen} />
          <Stack.Screen name="SignUp" component={SignUpScreen} />
          <Stack.Screen name="SetName" component={SetNameScreen} />

          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Settings"
            component={SettingsScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Map"
            component={MapScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Calendar"
            component={CalendarScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Add New"
            component={AddNewItemScreen}
            options={{ headerShown: false }}
          />
          <Stack.Screen
            name="Audio"
            component={AudioScreen}
            options={{ headerShown: false }}
          />

          {user && (
            <Stack.Screen
              name="ProtectedArea"
              component={ProtectedLayout}
              options={{ headerShown: false }}
            />
          )}
        </Stack.Navigator>
      </NavigationContainer>
  );
}
