import { initializeApp } from 'firebase/app';
import {
  getAuth, connectAuthEmulator, onAuthStateChanged, createUserWithEmailAndPassword,
  signInWithEmailAndPassword, signOut, sendEmailVerification, sendPasswordResetEmail, reload,
} from 'firebase/auth';
import {
  getFirestore, connectFirestoreEmulator, collection, doc, getDoc, getDocs,
  query, orderBy, runTransaction, serverTimestamp,
} from 'firebase/firestore';
import { validateDeck } from './cards.js';

const env = import.meta.env;
const config = {
  apiKey: env.VITE_FIREBASE_API_KEY, authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID, appId: env.VITE_FIREBASE_APP_ID,
};
export const configured = env.MODE !== 'demo' && Object.values(config).every((value) => value && !/replace-me|your-project/.test(value));
let auth;
let db;
if (configured) {
  const app = initializeApp(config);
  auth = getAuth(app);
  db = getFirestore(app);
  if (env.DEV && env.VITE_USE_EMULATORS === 'true') {
    connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
    connectFirestoreEmulator(db, '127.0.0.1', 8080);
  }
}

export const session = { user: null, approved: false, ready: !configured };
export function watchSession(callback) {
  if (!configured) { callback(session); return () => {}; }
  return onAuthStateChanged(auth, async (user) => {
    session.user = user;
    session.approved = false;
    session.ready = false;
    callback(session);
    try {
      const approved = user && (await getDoc(doc(db, 'creators', user.uid))).exists();
      if (auth.currentUser?.uid === user?.uid) session.approved = Boolean(approved);
    } catch { /* Keep writes disabled when approval cannot be checked. */ }
    if (auth.currentUser?.uid === user?.uid) {
      session.ready = true;
      callback(session);
    }
  });
}

export async function accountAction(action, email, password) {
  if (!configured) throw new Error('Connect Firebase to enable creator accounts. See the project README.');
  if (action === 'register') {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    try { await sendEmailVerification(user); }
    catch { throw new Error('Account created, but the verification email could not be sent. Use Resend verification to try again.'); }
  } else if (action === 'login') await signInWithEmailAndPassword(auth, email, password);
  else if (action === 'reset') await sendPasswordResetEmail(auth, email);
  else if (action === 'logout') await signOut(auth);
  else if (action === 'verify') await sendEmailVerification(auth.currentUser);
  else if (action === 'refresh') {
    await reload(auth.currentUser);
    await auth.currentUser.getIdToken(true);
    session.user = auth.currentUser;
    session.approved = (await getDoc(doc(db, 'creators', auth.currentUser.uid))).exists();
  }
}

export function canPublish() {
  return configured && session.ready && session.user?.emailVerified && session.approved;
}

export async function listDecks() {
  const snapshot = await getDocs(query(collection(db, 'decks'), orderBy('updatedAt', 'desc')));
  return snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
}

export async function readDeck(id) {
  const ref = doc(db, 'decks', id);
  const metadata = await getDoc(ref);
  if (!metadata.exists()) throw new Error('This deck was deleted or the link is incorrect.');
  const cards = await getDocs(query(collection(ref, 'cards'), orderBy('position')));
  return { id, ...metadata.data(), cards: cards.docs.map((item) => item.data()) };
}

export async function saveDeck(draft) {
  const error = validateDeck(draft);
  if (error) throw new Error(error);
  if (!canPublish()) throw new Error('Sign in with a verified, approved creator account to publish.');
  const userId = session.user.uid;
  const ref = draft.id ? doc(db, 'decks', draft.id) : doc(collection(db, 'decks'));
  await runTransaction(db, async (transaction) => {
    const previous = await transaction.get(ref);
    if (draft.id && (!previous.exists() || previous.data().revision !== draft.revision)) {
      throw new Error('This deck changed in another tab. Your edits are still here. Copy them before reloading the latest deck.');
    }
    if (previous.exists() && previous.data().ownerId !== userId) throw new Error('Only the deck owner can edit this deck.');
    const old = previous.exists() ? previous.data() : null;
    transaction.set(ref, {
      title: draft.title.trim(), unit: draft.unit.trim(), ownerId: userId,
      cardCount: draft.cards.length, revision: (old?.revision || 0) + 1,
      createdAt: old?.createdAt || serverTimestamp(), updatedAt: serverTimestamp(),
    });
    draft.cards.forEach((card, position) => transaction.set(doc(ref, 'cards', String(position)), {
      front: card.front.trim(), back: card.back.trim(), position,
    }));
    for (let i = draft.cards.length; i < (old?.cardCount || 0); i++) transaction.delete(doc(ref, 'cards', String(i)));
  });
  return ref.id;
}

export async function deleteDeck(deck) {
  if (!canPublish()) throw new Error('Sign in with a verified, approved creator account to delete.');
  const ref = doc(db, 'decks', deck.id);
  await runTransaction(db, async (transaction) => {
    const snapshot = await transaction.get(ref);
    if (!snapshot.exists()) throw new Error('This deck has already been deleted.');
    if (snapshot.data().ownerId !== session.user.uid) throw new Error('Only the deck owner can delete this deck.');
    if (snapshot.data().revision !== deck.revision) throw new Error('This deck changed. Reload it before deleting.');
    for (let i = 0; i < snapshot.data().cardCount; i++) transaction.delete(doc(ref, 'cards', String(i)));
    transaction.delete(ref);
  });
}

export function friendlyError(error) {
  const messages = {
    'auth/invalid-credential': 'Email or password is incorrect.',
    'auth/invalid-email': 'Enter a valid email address.',
    'auth/email-already-in-use': 'This email already has an account. Try signing in or reset your password.',
    'auth/weak-password': 'Use a password with at least 6 characters.',
    'auth/too-many-requests': 'Too many attempts. Please wait a few minutes before trying again.',
    'auth/network-request-failed': 'Cannot connect. Check your connection and try again.',
    'auth/operation-not-allowed': 'Email/password sign-in is not enabled in Firebase yet.',
    'permission-denied': 'Access denied. Check that your email is verified and your creator account is approved.',
    'unavailable': 'Cannot reach the database. Check your connection and try again.',
  };
  return messages[error.code] || error.message || 'Something went wrong. Please try again.';
}
