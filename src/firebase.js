// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBQ1sAN4YE-MEV0BqZxxb-vhIoRrW6FSqA",
  authDomain: "todolist-7f536.firebaseapp.com",
  projectId: "todolist-7f536",
  storageBucket: "todolist-7f536.firebasestorage.app",
  messagingSenderId: "533110784811",
  appId: "1:533110784811:web:b01ab7e78a4062fa63bb6e",
  measurementId: "G-RZRK2MT1BN"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp)
export { db }