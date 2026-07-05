'use client'

import { initializeApp, getApps, getApp } from 'firebase/app'
import {
  getAuth,
  GoogleAuthProvider,
  setPersistence,
  browserLocalPersistence,
} from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'
import { getStorage } from 'firebase/storage'

// Firebase configuration
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

// Validate configuration
const isConfigured = Object.values(firebaseConfig).every(val => val && val !== 'undefined')

// Initialize Firebase (only once)
let app
let auth
let db
let storage
let googleProvider

if (isConfigured) {
  // Initialize app only if not already initialized
  app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig)

  // Initialize Auth
  auth = getAuth(app)

  // Initialize Firestore
  db = getFirestore(app)

  // Initialize Storage
  storage = getStorage(app)

  // Set persistence
  setPersistence(auth, browserLocalPersistence).catch((error) => {
    console.error('[v0] Error setting auth persistence:', error)
  })

  // Google Auth Provider
  googleProvider = new GoogleAuthProvider()
  googleProvider.addScope('profile')
  googleProvider.addScope('email')
}

export { app, auth, db, storage, googleProvider, isConfigured }
