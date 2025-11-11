import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCEulsxC_Ac0m91zzv89iHhHHM_Tp_mPpY",
  authDomain: "autentification-d77ae.firebaseapp.com",
  projectId: "autentification-d77ae",
  storageBucket: "autentification-d77ae.firebasestorage.app",
  messagingSenderId: "992079990198",
  appId: "1:992079990198:web:0f375a02e5265e6ec64517",
  measurementId: "G-TWKXDYVK74"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export { auth, googleProvider };