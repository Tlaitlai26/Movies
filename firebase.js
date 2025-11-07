import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCMzHm8LWM4XbSPKeLgNUasVw25jJAGCQY",
  authDomain: "movie-review-eeeb7.firebaseapp.com",
  projectId: "movie-review-eeeb7",
  storageBucket: "movie-review-eeeb7.firebasestorage.app",
  messagingSenderId: "579768749249",
  appId: "1:579768749249:web:a1974461f2a12831659840",
  measurementId: "G-30CYH9L4HT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);