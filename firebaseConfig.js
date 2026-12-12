import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword,GoogleAuthProvider,signInWithPopup,onAuthStateChanged,signOut,
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAFYmaaynUehAhdsdixcG5DrTgE5G-1vZs",
  authDomain: "signup-loginpage-ae301.firebaseapp.com",
  projectId: "signup-loginpage-ae301",
  storageBucket: "signup-loginpage-ae301.firebasestorage.app",
  messagingSenderId: "882537322197",
  appId: "1:882537322197:web:5cd074c41b57f3cd10f45c",
  measurementId: "G-05M5D8HV2Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export {getAuth,createUserWithEmailAndPassword,signInWithEmailAndPassword,GoogleAuthProvider,signInWithPopup,onAuthStateChanged,signOut,
};
