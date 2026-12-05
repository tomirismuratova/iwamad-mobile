import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { initializeAuth } from 'firebase/auth';
import { persistence } from './authPersistence';

const firebaseConfig = {
  apiKey: 'AIzaSyAiVwPpmP7DFfusdFMmRHX1GewFUqgRyFc',
  authDomain: 'iwamad-chat-8836a.firebaseapp.com',
  databaseURL: 'https://iwamad-chat-8836a-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iwamad-chat-8836a',
  storageBucket: 'iwamad-chat-8836a.firebasestorage.app',
  messagingSenderId: '460289580545',
  appId: '1:460289580545:web:b048ff68dba8477ac9aa00',
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = initializeAuth(app, { persistence });