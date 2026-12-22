import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import {
  getDatabase,
  ref,
  set,
  update,
  onValue
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-database.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.0.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBxOJT2J57-ekBG5pa2vqGDtbk78o-oCoc",
  authDomain: "nex7-3df00.firebaseapp.com",
  databaseURL: "https://nex7-3df00-default-rtdb.firebaseio.com",
  projectId: "nex7-3df00"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);

const ROOT_PATH = "aviro_platform/v1";
const LOCAL_KEY = "AVIRO_SHARED_PLATFORM_V9";

export function pushPlatformToCloud(data) {
  localStorage.setItem(LOCAL_KEY, JSON.stringify(data));
  return set(ref(db, ROOT_PATH), data);
}

export function patchPlatformPath(subPath, payload) {
  return update(ref(db, `${ROOT_PATH}/${subPath}`), payload);
}

export function listenPlatformCloud(onRemoteData) {
  const rootRef = ref(db, ROOT_PATH);
  return onValue(rootRef, (snap) => {
    if (!snap.exists()) return;
    const remote = snap.val();
    localStorage.setItem(LOCAL_KEY, JSON.stringify(remote));
    onRemoteData(remote);
  });
}

export const adminAuth = {
  login: (email, password) => signInWithEmailAndPassword(auth, email, password),
  logout: () => signOut(auth),
  onChange: (cb) => onAuthStateChanged(auth, cb)
};