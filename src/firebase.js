import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getMessaging, getToken, onMessage } from "firebase/messaging";
import { getFirestore } from "firebase/firestore";

//  web app's Firebase configuration
const firebaseConfig = {


    apiKey: "AIzaSyBPRD41KRvwVviguEKXxSdjy36uY7jJmOg",
    authDomain: "vsb-auction-house.firebaseapp.com",
    projectId: "vsb-auction-house",
    storageBucket: "vsb-auction-house.firebasestorage.app",
    messagingSenderId: "584022070686",
    appId: "1:584022070686:web:6a530ad59797351094328f",
    measurementId: "G-Y80QEG25RT"
};

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

export { messaging, getToken, onMessage };