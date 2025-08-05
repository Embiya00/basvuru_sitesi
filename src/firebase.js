import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
    apiKey: "AIzaSyBDNL04XahYmsUGgqiNWoY5qdbUf484MCg",
    authDomain: "turkuvaz-basvuru2.firebaseapp.com",
    projectId: "turkuvaz-basvuru2",
    storageBucket: "turkuvaz-basvuru2.appspot.com",
    messagingSenderId: "905920397452",
    appId: "1:905920397452:web:6d6ff76f0119af4cc57ba9"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const storage = getStorage(app);

export { db, storage };