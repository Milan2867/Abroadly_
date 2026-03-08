import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDCLyf4EdalPMhsfguBgxOEBiT3vPo85R0",
  authDomain: "abroadly-8ed94.firebaseapp.com",
  projectId: "abroadly-8ed94",
  storageBucket: "abroadly-8ed94.firebasestorage.app",
  messagingSenderId: "154343752626",
  appId: "1:154343752626:web:cc787a7ea944c941171aab",
  measurementId: "G-9D97KMR0XV"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

/*import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

// Firebase configuration (Firebase Console se copy karo)
const firebaseConfig = {
  apiKey: "AIzaSyD...",
  authDomain: "abroadly-8ed94.firebaseapp.com",
  projectId: "abroadly-8ed94",
  storageBucket: "abroadly-8ed94.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);*/