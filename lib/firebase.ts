import { initializeApp, getApps } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: "AIzaSyBLa8xX420lYu2c4AkN18lXGh1TYJMXPmI",
  authDomain: "tesseract-729ce.firebaseapp.com",
  projectId: "tesseract-729ce",
  storageBucket: "tesseract-729ce.firebasestorage.app",
  messagingSenderId: "93109964465",
  appId: "1:93109964465:web:c80cafd95cf08484501c90",
  measurementId: "G-SKYJS4BX8S"
}

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]

export const auth = getAuth(app)
export const db = getFirestore(app)
export const googleProvider = new GoogleAuthProvider()
