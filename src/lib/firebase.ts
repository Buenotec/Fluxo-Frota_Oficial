import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithRedirect, signOut, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, doc, getDoc, setDoc, onSnapshot, collection, query, getDocs, updateDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

// Detect Netlify production deployment or other external hosted environments
const isExternalDeploy = 
  typeof window !== 'undefined' && 
  (window.location.hostname.includes('netlify.app') || 
   window.location.hostname.includes('fluxo-frota-oficial') ||
   (!window.location.hostname.includes('run.app') && 
    !window.location.hostname.includes('localhost') && 
    !window.location.hostname.includes('127.0.0.1')));

// Use official user Firebase credentials on production external deployments
const configToUse = isExternalDeploy ? {
  apiKey: "AIzaSyAjjKZYAmy8SfLu3Ahb37GawNf4BvwYpdo",
  authDomain: "fluxo-frota-oficial.firebaseapp.com",
  projectId: "fluxo-frota-oficial",
  storageBucket: "fluxo-frota-oficial.firebasestorage.app",
  messagingSenderId: "675272405968",
  appId: "1:675272405968:web:6b3cf740f4e6c4f03a7fd5",
  measurementId: "G-LVQLZYDG4Y",
  firestoreDatabaseId: "(default)"
} : firebaseConfig;

const app = initializeApp(configToUse);
export const auth = getAuth(app);
export const db = getFirestore(app, configToUse.firestoreDatabaseId === "(default)" ? undefined : (configToUse as any).firestoreDatabaseId);

export const googleProvider = new GoogleAuthProvider();

export { 
  signInWithPopup, 
  signInWithRedirect,
  signOut, 
  onAuthStateChanged,
  doc,
  getDoc,
  setDoc,
  onSnapshot,
  collection,
  query,
  getDocs,
  updateDoc,
  deleteDoc,
  serverTimestamp
};
