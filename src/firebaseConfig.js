import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";


const firebaseConfig = {
  apiKey: "AIzaSyBGqYcoQeDWlh54yxtxW-XhIjQecmTiQ6k",
  authDomain: "nalot-multisystems-webapp.firebaseapp.com",
  projectId: "nalot-multisystems-webapp",
  storageBucket: "nalot-multisystems-webapp.firebasestorage.app",
  messagingSenderId: "1021516770965",
  appId: "1:1021516770965:web:8b90f062fecc13cbb7b59c",
  measurementId: "G-BMRE2NPY6W",
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);