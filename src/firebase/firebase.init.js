// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyBZ0xvznaOVwdqocUBArgLusKyYDnULjm4",
//   authDomain: "projectn-96980.firebaseapp.com",
//   projectId: "projectn-96980",
//   storageBucket: "projectn-96980.firebasestorage.app",
//   messagingSenderId: "922796903997",
//   appId: "1:922796903997:web:e964912d9d2e8ec39a6454"
// };

const firebaseConfig = {
  apiKey: "AIzaSyAvx6Hi9xbT3Auz6614VKayG9Ro3wsyMjI",
  authDomain: "skillshare-6ca34.firebaseapp.com",
  projectId: "skillshare-6ca34",
  storageBucket: "skillshare-6ca34.firebasestorage.app",
  messagingSenderId: "580327262466",
  appId: "1:580327262466:web:03e262c7667ede7c645a1b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
