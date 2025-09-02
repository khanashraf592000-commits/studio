
import { initializeApp, getApp, getApps } from 'firebase/app';

const firebaseConfig = {
  projectId: "king-traders-hub",
  appId: "1:89851653844:web:e10c2ed78741adc22c5541",
  storageBucket: "king-traders-hub.firebasestorage.app",
  apiKey: "AIzaSyDhnnFay_vtykaaR__-Js7TF1M2VfCTLXg",
  authDomain: "king-traders-hub.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "89851653844"
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export { app };
