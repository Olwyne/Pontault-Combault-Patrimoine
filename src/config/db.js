import { initializeApp } from 'firebase/app'
import { getDatabase, connectDatabaseEmulator } from 'firebase/database'
import { getStorage, connectStorageEmulator, ref as storageReference } from 'firebase/storage'

export const fire = initializeApp({
      apiKey: "AIzaSyAVjzLAX7YzDSJueE2VxUxqDZawSZlJTt8",
      authDomain: "patrimoine-pontault-combault.firebaseapp.com",
      databaseURL: "https://patrimoine-pontault-combault.firebaseio.com",
      projectId: "patrimoine-pontault-combault",
      storageBucket: "patrimoine-pontault-combault.appspot.com",
      messagingSenderId: "1069741740602" })

export const db = getDatabase(fire)

export const storage = getStorage(fire)

// Local dev (docker compose): talk to the Firebase emulators instead of prod
if (import.meta.env.VITE_USE_EMULATORS === 'true') {
  connectDatabaseEmulator(db, 'localhost', 9010)
  connectStorageEmulator(storage, 'localhost', 9209)
}

export const storageRef = storageReference(storage)
