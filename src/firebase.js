import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your Firebase configuration (you already have this)
const firebaseConfig = {
  apiKey: "AIzaSyBoTX22_Ij_WLXhXCGqWuHlVs1LO5fWEmQ",
  authDomain: "learnmate-8a6a7.firebaseapp.com",
  projectId: "learnmate-8a6a7",
  storageBucket: "learnmate-8a6a7.firebasestorage.app",
  messagingSenderId: "600665453286",
  appId: "1:600665453286:web:2bb052db0e5761016c8127",
  measurementId: "G-0GN3GY3WW5"
};

// Initialize Firebase App
const app = initializeApp(firebaseConfig);

// Initialize Auth & Firestore
const auth = getAuth(app);
const db = getFirestore(app);

// Export so we can use in App.js
export { auth, db };