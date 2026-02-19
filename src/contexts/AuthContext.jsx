import { createContext, useContext, useState, useEffect } from 'react'
import { auth, db } from '../firebase'
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
} from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'

const AuthContext = createContext()

export function useAuth() {
    return useContext(AuthContext)
}

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null)
    const [userProfile, setUserProfile] = useState(null)
    const [loading, setLoading] = useState(true)

    // Register a new user and store profile in Firestore
    async function register(email, password, profileData) {
        const credential = await createUserWithEmailAndPassword(auth, email, password)
        const uid = credential.user.uid

        // Store user profile in Firestore
        await setDoc(doc(db, 'users', uid), {
            ...profileData,
            email,
            createdAt: new Date().toISOString(),
            totalEarnings: 0,
            totalJobsCompleted: 0,
            firstJobCompleted: false,
            fairnessScore: 0,
            priorityScore: profileData.role === 'worker' ? 72 : 0,
        })

        // Fetch the profile back
        const profile = { ...profileData, email, uid }
        setUserProfile(profile)
        return credential
    }

    // Log in an existing user
    async function login(email, password) {
        const credential = await signInWithEmailAndPassword(auth, email, password)
        // Fetch profile from Firestore
        const userDoc = await getDoc(doc(db, 'users', credential.user.uid))
        if (userDoc.exists()) {
            setUserProfile({ ...userDoc.data(), uid: credential.user.uid })
        }
        return credential
    }

    // Log out
    function logout() {
        setUserProfile(null)
        return signOut(auth)
    }

    // Listen for auth state changes
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
            setCurrentUser(user)
            if (user) {
                try {
                    const userDoc = await getDoc(doc(db, 'users', user.uid))
                    if (userDoc.exists()) {
                        setUserProfile({ ...userDoc.data(), uid: user.uid })
                    }
                } catch (err) {
                    console.error('Error fetching user profile:', err)
                }
            } else {
                setUserProfile(null)
            }
            setLoading(false)
        })
        return unsubscribe
    }, [])

    const value = {
        currentUser,
        userProfile,
        loading,
        register,
        login,
        logout,
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}
