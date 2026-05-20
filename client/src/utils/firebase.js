import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interviewiq-401dd.firebaseapp.com",
  projectId: "interviewiq-401dd",
  storageBucket: "interviewiq-401dd.firebasestorage.app",
  messagingSenderId: "601499969800",
  appId: "1:601499969800:web:9ec3daddb2cbccf176e4bd"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
const provider = new GoogleAuthProvider()

export {auth,provider}