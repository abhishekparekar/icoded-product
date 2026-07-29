import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, collection, addDoc, getDocs, doc, setDoc, deleteDoc, query, orderBy, Timestamp } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { getAnalytics, isSupported } from 'firebase/analytics';

// User provided Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBX19VWQ81SAB5Hy_gkMyV6Dwx9SZgy6iI",
  authDomain: "job-portal-85414.firebaseapp.com",
  databaseURL: "https://job-portal-85414-default-rtdb.firebaseio.com",
  projectId: "job-portal-85414",
  storageBucket: "job-portal-85414.firebasestorage.app",
  messagingSenderId: "699831995778",
  appId: "1:699831995778:web:86d6dd877cb58858d4d39b",
  measurementId: "G-5GH6PD4JCN"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const db = getFirestore(app);
export const auth = getAuth(app);

// Initialize Analytics if supported in environment
export let analytics: any = null;
isSupported().then(supported => {
  if (supported) {
    analytics = getAnalytics(app);
  }
});

export interface LeadSubmission {
  id?: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  source: 'product' | 'service' | 'general';
  refId: string;
  refName: string;
  refSlug: string;
  plan?: string | null;
  status: 'new' | 'contacted' | 'converted' | 'lost';
  createdAt: string;
}

// Local Storage Lead Store Fallback for offline/demo
const LOCAL_LEADS_KEY = 'next_suite_leads';

export const saveLead = async (leadData: Omit<LeadSubmission, 'createdAt' | 'status'>) => {
  const newLead: LeadSubmission = {
    ...leadData,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  try {
    // Attempt Firestore write
    const docRef = await addDoc(collection(db, 'leads'), {
      ...newLead,
      createdAt: Timestamp.now()
    });
    newLead.id = docRef.id;
  } catch (err) {
    console.warn("Firestore not configured or offline. Saving lead to local storage.", err);
    const existing = JSON.parse(localStorage.getItem(LOCAL_LEADS_KEY) || '[]');
    newLead.id = 'lead_' + Date.now();
    existing.unshift(newLead);
    localStorage.setItem(LOCAL_LEADS_KEY, JSON.stringify(existing));
  }

  return newLead;
};

export const getLeads = async (): Promise<LeadSubmission[]> => {
  try {
    const q = query(collection(db, 'leads'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate ? doc.data().createdAt.toDate().toISOString() : new Date().toISOString()
      } as LeadSubmission));
    }
  } catch (err) {
    console.warn("Firestore fetch failed. Falling back to local storage.", err);
  }

  // Fallback local storage
  const localLeads = JSON.parse(localStorage.getItem(LOCAL_LEADS_KEY) || '[]');
  return localLeads;
};
