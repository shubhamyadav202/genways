import {getAuth, GoogleAuthProvider} from "firebase/auth"
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "genways-ba019.firebaseapp.com",
  projectId: "genways-ba019",
  storageBucket: "genways-ba019.firebasestorage.app",
  messagingSenderId: "708964921701",
  appId: "1:708964921701:web:93d9fd9c89cb60f3eb718c",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export {auth , provider}
