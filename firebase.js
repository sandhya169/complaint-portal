// Import Firebase SDK
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Your Firebase config (copy from Firebase console)
const firebaseConfig = {
    apiKey: "AIzaSyBLX9gZfx5SfkzeF7FTja8rFdtL3WD3QlA",
  authDomain: "hostel-app-aa5bf.firebaseapp.com",
  projectId: "hostel-app-aa5bf",
  storageBucket: "hostel-app-aa5bf.firebasestorage.app",
  messagingSenderId: "1074227105706",
  appId: "1:1074227105706:web:9f88cc552c71b379ad25d3",
  measurementId: "G-K7PF33GVJX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);
export const auth = getAuth(app);