import { auth } from "../firebase"; // ✅ now it will work
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut
} from "firebase/auth";

// Example signup function
export const signUp = (email, password) => {
  return createUserWithEmailAndPassword(auth, email, password);
};

// Example login function
export const login = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

// Example logout function
export const logout = () => {
  return signOut(auth);
};
