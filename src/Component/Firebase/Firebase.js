import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCqneubZE71HZiHfsSsV8TwYa8oJ9sYLRc",
  authDomain: "electro-5fa1f.firebaseapp.com",
  projectId: "electro-5fa1f",
  storageBucket: "electro-5fa1f.firebasestorage.app",
  messagingSenderId: "727910445052",
  appId: "1:727910445052:web:407b131f7da0bb83070c79",
  measurementId: "G-1GWBD466JE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
