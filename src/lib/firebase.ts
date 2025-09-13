// Import the functions you need from the SDKs you need
import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "studio-5445686033-e0ed1",
  "appId": "1:136282658330:web:167a4349a11a5aa44b63a3",
  "storageBucket": "studio-5445686033-e0ed1.firebasestorage.app",
  "apiKey": "AIzaSyBHB1MCaU4YViKIuS8DPzF-ZdlYCJB1XFs",
  "authDomain": "studio-5445686033-e0ed1.firebaseapp.com",
  "messagingSenderId": "136282658330"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { app, db };
