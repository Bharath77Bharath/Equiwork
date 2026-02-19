import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
    apiKey: "AIzaSyBkMtTJ_T-KIy97zoXiF2AeG__CgWIey3E",
    authDomain: "equiwork-app-2026.firebaseapp.com",
    projectId: "equiwork-app-2026",
    storageBucket: "equiwork-app-2026.firebasestorage.app",
    messagingSenderId: "731474615417",
    appId: "1:731474615417:web:d3c521c7bcc9c3bda188a8"
}

const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)
export default app
