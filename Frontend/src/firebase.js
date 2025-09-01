// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage"; // <-- ADD THIS

// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDB4lny_XmKhC-hUth0eWhXf7mxsbi6RYc",
  authDomain: "campushub-e83dd.firebaseapp.com",
  projectId: "campushub-e83dd",
  storageBucket: "campushub-e83dd.firebasestorage.app",
  messagingSenderId: "586882330047",
  appId: "1:586882330047:web:f6496a04902a0e0dc4450a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app); // <-- Firestore instance
export const storage = getStorage(app); // <-- AND ADD THIS LINE