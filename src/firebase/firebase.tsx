import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDZNY2WhVuGybGWTsH7CzL3rBpuT8srjig",
  authDomain: "colegio-b8830.firebaseapp.com",
  projectId: "colegio-b8830",
  storageBucket: "colegio-b8830.firebasestorage.app",
  messagingSenderId: "181142611627",
  appId: "1:181142611627:web:3fdb006ad48096c37939ee"
};

const app=initializeApp(firebaseConfig);
const auth=getAuth(app);
const db=getFirestore(app);

export { auth, db };


