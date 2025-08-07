// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAKFt2skB4rINtn0MHQaBytIk-XuJMMyD4",
  authDomain: "coffe-firebase-ad9a6.firebaseapp.com",
  projectId: "coffe-firebase-ad9a6",
  storageBucket: "coffe-firebase-ad9a6.firebasestorage.app",
  messagingSenderId: "356247935911",
  appId: "1:356247935911:web:a9721d11b86e03c28c3482"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
