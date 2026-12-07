import { initializeApp, getApp, getApps } from "firebase/app";
import {
  initializeAuth,
  getAuth,
  getReactNativePersistence,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

// REPLACE WITH YOUR KEYS
const firebaseConfig = {
  
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

const persistence = getReactNativePersistence(ReactNativeAsyncStorage);

function createAuth() {
  try {
    return initializeAuth(app, { persistence });
  } catch (error) {
    // initializeAuth throws if it already ran (for example after a fast refresh)
    return getAuth(app);
  }
}

export const auth = createAuth();
export const db = getFirestore(app);