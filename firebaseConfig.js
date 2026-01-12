import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCw4E5Ub3Xm7_K3-dGR8YzXbFkH2BV8",
  authDomain: "coffe-shop-a9764.firebaseapp.com",
  projectId: "coffe-shop-a9764",
  storageBucket: "coffe-shop-a9764.appspot.com",
  messagingSenderId: "328505965010",
  appId: "1:328505965010:web:e79323fc1824d695d2700b"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);