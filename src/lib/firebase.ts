import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, type User } from 'firebase/auth';
import {
  doc,
  getDoc,
  getDocFromServer,
  getFirestore,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const BOOTSTRAPPED_ADMIN_EMAIL = 'andrew@fencing.org.hk';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();

export async function verifyUserIsAdmin(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) {
    return false;
  }

  const emailLower = user.email?.trim().toLowerCase() ?? '';
  if (emailLower === BOOTSTRAPPED_ADMIN_EMAIL) {
    return true;
  }

  try {
    const uidSnap = await getDoc(doc(db, 'admins', user.uid));
    if (uidSnap.exists()) {
      return true;
    }
  } catch {
    // Non-admins receive permission-denied on /admins/{uid}; continue to email check
  }

  if (emailLower) {
    try {
      const emailSnap = await getDoc(doc(db, 'adminEmails', emailLower));
      if (emailSnap.exists()) {
        return true;
      }
    } catch {
      return false;
    }
  }

  return false;
}

const mediaCache = new Map<string, string>();
const pendingMediaFetches = new Map<string, Promise<string>>();

export async function resolveMediaUrl(src: string): Promise<string> {
  if (!src || !src.startsWith('media://')) {
    return src;
  }

  const mediaId = src.slice('media://'.length).trim();
  if (!mediaId) return '';

  const cached = mediaCache.get(mediaId);
  if (cached) return cached;

  const inflight = pendingMediaFetches.get(mediaId);
  if (inflight) return inflight;

  const fetchPromise = (async () => {
    try {
      const snap = await getDoc(doc(db, 'media', mediaId));
      if (snap.exists()) {
        const dataUrl = String(snap.data().dataUrl || '');
        if (dataUrl) {
          mediaCache.set(mediaId, dataUrl);
          return dataUrl;
        }
      }
      return '';
    } catch {
      return '';
    } finally {
      pendingMediaFetches.delete(mediaId);
    }
  })();

  pendingMediaFetches.set(mediaId, fetchPromise);
  return fetchPromise;
}

async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const attempts = [
        { maxDim: 960, quality: 0.8 },
        { maxDim: 800, quality: 0.72 },
        { maxDim: 640, quality: 0.65 },
        { maxDim: 480, quality: 0.6 },
      ];

      for (const { maxDim, quality } of attempts) {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const targetW = Math.max(1, Math.round(img.width * scale));
        const targetH = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context unavailable.'));
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        if (dataUrl.length <= 340000) {
          resolve(dataUrl);
          return;
        }
      }

      reject(new Error('Image is too large even after compression. Please choose a smaller photo.'));
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not read the selected image file.'));
    };

    img.src = objectUrl;
  });
}

export async function uploadAdminPhoto(
  file: File,
  folder: 'products' | 'site'
): Promise<string> {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    throw new Error('You must be signed in as a verified admin to upload photos.');
  }

  const dataUrl = await compressImageToDataUrl(file);
  const rand = Math.random().toString(36).slice(2, 8);
  const mediaId = `img_${folder}_${Date.now()}_${rand}`;
  const cleanFileName = (file.name || 'photo.jpg').slice(0, 120);

  try {
    await setDoc(doc(db, 'media', mediaId), {
      dataUrl,
      fileName: cleanFileName,
      createdAt: serverTimestamp(),
      createdBy: uid,
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `media/${mediaId}`);
  }

  mediaCache.set(mediaId, dataUrl);
  return `media://${mediaId}`;
}
