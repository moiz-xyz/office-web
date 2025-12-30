"use server"

import admin from "firebase-admin"
import { cert } from "firebase-admin/app"
import { getFirestore } from "firebase-admin/firestore"

// Initialize Firebase only once
function initializeFirebase() {
  if (admin.apps.length > 0) {
    admin.app() // Return existing app
    return
  }

  const config = {
    type: process.env.FIREBASE_ACCOUNT_TYPE,
    project_id: process.env.FIREBASE_PROJECT_ID,
    private_key_id: process.env.FIREBASE_PRIVATE_KEY_ID,
    private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    client_email: process.env.FIREBASE_CLIENT_EMAIL,
    client_id: process.env.FIREBASE_CLIENT_ID,
    auth_uri: process.env.FIREBASE_AUTH_URI,
    token_uri: process.env.FIREBASE_TOKEN_URI,
    auth_provider_x509_cert_url: process.env.FIREBASE_AUTH_PROVIDER_CERT_URL,
    client_x509_cert_url: process.env.FIREBASE_CLIENT_CERT_URL,
    universe_domain: process.env.FIREBASE_UNIVERSE_DOMAIN,
  }

  try {
    admin.initializeApp({
      credential: cert(config),
    })
    const database = getFirestore()
    database.settings({ ignoreUndefinedProperties: true })
    return
  } catch (error) {
    console.error("Firebase initialization error:", error, config)
    throw error
  }
}

const getDb = () => {
  // Initialize
  initializeFirebase()
  const database = getFirestore()
  return database
}

// Get Firestore instance

export { getDb }
