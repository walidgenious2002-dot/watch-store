import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { useEffect, useState } from 'react'
import { auth, googleProvider } from '../firebase.js'
import { AuthContext } from './AuthContext.js'

// Firebase user theke shudhu dorkari data nei
const toUser = (u) =>
  u && {
    uid: u.uid,
    name: u.displayName,
    email: u.email,
    photo: u.photoURL,
  }

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(Boolean(auth))

  useEffect(() => {
    if (!auth) return
    // Page reload korleo login state mone thake
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(toUser(currentUser))
      setLoading(false)
    })
  }, [])

  const register = async (name, email, password) => {
    const result = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(result.user, { displayName: name })
    // updateProfile onAuthStateChanged trigger kore na, tai nijei update kori
    setUser(toUser(result.user))
  }

  const login = (email, password) => signInWithEmailAndPassword(auth, email, password)

  const loginWithGoogle = () => signInWithPopup(auth, googleProvider)

  const logout = () => signOut(auth)

  const value = { user, loading, register, login, loginWithGoogle, logout }

  return <AuthContext value={value}>{children}</AuthContext>
}
