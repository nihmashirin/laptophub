import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCeOzFv18lAD8UwCOvnnT6A1TvHX2M2s7I",
  authDomain: "industrious-involution-xgtt6.firebaseapp.com",
  projectId: "industrious-involution-xgtt6",
  storageBucket: "industrious-involution-xgtt6.firebasestorage.app",
  messagingSenderId: "596362550551",
  appId: "1:596362550551:web:77e535e47f853c5d892b52"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore with the named database ID
export const db = getFirestore(app, "ai-studio-laptophub-cc627794-ff8d-4743-80c8-f5c843975c1b");

export const LAPTOPS_COLLECTION = 'laptops';
export const CATEGORIES_COLLECTION = 'categories';
