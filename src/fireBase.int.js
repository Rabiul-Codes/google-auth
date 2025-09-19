// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDGYh2IsAzaRYEyBOETc0CgyVJIzyXxZ9k",
  authDomain: "login3-project-f4a74.firebaseapp.com",
  projectId: "login3-project-f4a74",
  storageBucket: "login3-project-f4a74.firebasestorage.app",
  messagingSenderId: "132409884282",
  appId: "1:132409884282:web:3bdf18d28c1834799445c3"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
export default auth;