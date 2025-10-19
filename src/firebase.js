// firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
 apiKey: "AIzaSyDXH9nKt_ayqzsroinHMjOJSEd-ozoNtqQ",
  authDomain: "otp-project-a42ac.firebaseapp.com",
  projectId: "otp-project-a42ac",
  storageBucket: "otp-project-a42ac.firebasestorage.app",
  messagingSenderId: "210373884133",
  appId: "1:210373884133:web:1ae73de36a2882af963c0c"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db, RecaptchaVerifier, signInWithPhoneNumber };
