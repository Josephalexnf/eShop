// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// If you want Firestore later
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAmTG-yCvjstNDnMPqoXwx_WZqnG-edqrE",
  authDomain: "eshop-76f51.firebaseapp.com",
  projectId: "eshop-76f51",
  storageBucket: "eshop-76f51.firebasestorage.app",
  messagingSenderId: "95787635815",
  appId: "1:95787635815:web:b0fafa0daf52ce9e3070c2",
  measurementId: "G-0DSPWMX5VF"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Export Auth (for Login.js)
export const auth = getAuth(app);

// ✅ Export Firestore (if you need DB later)
export const db = getFirestore(app);
