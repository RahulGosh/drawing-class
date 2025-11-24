import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBhChOWlx1dPNSunCdsu3JRrBXq59W5amw",
  authDomain: "drawing-class-def35.firebaseapp.com",
  databaseURL: "https://drawing-class-def35-default-rtdb.firebaseio.com",
  projectId: "drawing-class-def35",
  storageBucket: "drawing-class-def35.firebasestorage.app",
  messagingSenderId: "440281422396",
  appId: "1:440281422396:web:eb303833cea2b7a2a50139",
  measurementId: "G-W121RH518T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export {auth, app};