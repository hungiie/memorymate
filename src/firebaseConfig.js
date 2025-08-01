import { initializeApp, getApps } from "firebase/app";
import { getAuth, initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyB6G9c7LDlqG-oHXICivJnStsD_Hfdi2hg",
  authDomain: "iat359-project.firebaseapp.com",
  projectId: "iat359-project",
  storageBucket: "iat359-project.appspot.com",
  messagingSenderId: "190596806253",
  appId: "1:190596806253:web:25f6251f8c94c5e558f164",
};

let firebase_app;
if (!getApps().length) {
  firebase_app = initializeApp(firebaseConfig);
} else {
  firebase_app = getApps()[0]; 
}

// Initialize Firestore
const db = getFirestore(firebase_app);

let firebase_auth;
try {
  firebase_auth = initializeAuth(firebase_app, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage),
  });
} catch {
  firebase_auth = getAuth(firebase_app);
}

export { db, firebase_app, firebase_auth };
