import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getStorage, ref, uploadBytes, getDownloadURL, uploadString } from 'firebase/storage';
import firebaseConfig from '../../firebase-applet-config.json';

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const storage = getStorage(app);
export const auth = getAuth(app);

/**
 * Uploads a file (Blob or File) to Firebase Storage and returns the download URL.
 */
export async function uploadFileToStorage(file: Blob | File, path: string): Promise<string> {
  const storageRef = ref(storage, path);
  const snapshot = await uploadBytes(storageRef, file);
  return getDownloadURL(snapshot.ref);
}

/**
 * Uploads a base64 or data url string to Firebase Storage and returns the download URL.
 */
export async function uploadStringToStorage(dataString: string, path: string, format: 'base64' | 'base64url' | 'data_url' = 'data_url'): Promise<string> {
  const storageRef = ref(storage, path);
  const snapshot = await uploadString(storageRef, dataString, format);
  return getDownloadURL(snapshot.ref);
}
