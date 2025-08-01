// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAcPlFVXhNLWMtiQe0V5GrsdYfYMj7Y-DY",
  authDomain: "pibookbookmarkduotone.firebaseapp.com",
  projectId: "pibookbookmarkduotone",
  storageBucket: "pibookbookmarkduotone.firebasestorage.app",
  messagingSenderId: "17018191450",
  appId: "1:17018191450:web:5a1293f9da48ae3ab6e263",
  measurementId: "G-C8K6J4TBPY"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore();
const storage = getStorage();

export default app;
export { db, storage };