// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDaHrKxzwxvl6V6vZ4CSh_g1hXYY-YlGlQ",
  authDomain: "dine-time-js-d5d69.firebaseapp.com",
  projectId: "dine-time-js-d5d69",
  storageBucket: "dine-time-js-d5d69.firebasestorage.app",
  messagingSenderId: "542533149027",
  appId: "1:542533149027:web:75e8fa517a6f8372a0b356"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)