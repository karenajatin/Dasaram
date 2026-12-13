import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported as isAnalyticsSupported } from 'firebase/analytics';
import { getAuth, GoogleAuthProvider, type User } from 'firebase/auth';
import {
  addDoc,
  collection,
  doc,
  getDocFromServer,
  initializeFirestore,
  serverTimestamp,
} from 'firebase/firestore';

// User-provided Firebase configuration for project: bhagiratha-425
const firebaseConfig = {
  apiKey: 'AIzaSyAdkuhMh3goBNlODC1EhllPDhGZOQcxLXw',
  authDomain: 'bhagiratha-425.firebaseapp.com',
  projectId: 'bhagiratha-425',
  storageBucket: 'bhagiratha-425.firebasestorage.app',
  messagingSenderId: '925010097445',
  appId: '1:925010097445:web:413b1951704762139b56cc',
  measurementId: 'G-SEM67SB6TM',
};

const app = initializeApp(firebaseConfig);
export const db = initializeFirestore(app, {
  experimentalAutoDetectLongPolling: true,
});
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Initialize Firebase Analytics safely only when supported by the browser environment
if (typeof window !== 'undefined') {
  void isAnalyticsSupported()
    .then((supported) => {
      if (supported) {
        getAnalytics(app);
      }
    })
    .catch(() => {
      // Analytics unavailable in restricted browser contexts
    });
}

export const OWNER_ADMIN_EMAIL = 'karenajatin425@gmail.com';

export function isVerifiedOwner(user: User | null): boolean {
  if (!user || !user.email || !user.emailVerified) return false;
  return user.email.toLowerCase() === OWNER_ADMIN_EMAIL.toLowerCase();
}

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
  path: string | null,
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

// Validation limits synchronized verbatim with firebase-blueprint.json & firestore.rules
export const INQUIRY_LIMITS = {
  businessName: { min: 2, max: 120 },
  ownerName: { min: 2, max: 100 },
  mobileNumber: { min: 7, max: 20, pattern: /^[0-9+\-\s()]{7,20}$/ },
  email: { min: 5, max: 120, pattern: /^[^@\s]+@[^@\s]+\.[^@\s]+$/ },
  address: { min: 5, max: 300 },
  notes: { max: 600 },
  adminNotes: { max: 600 },
} as const;

export type InquiryServiceType = 'website' | 'marketing_game' | 'both';
export type InquiryStatus = 'new' | 'contacted' | 'in_progress' | 'completed';

export interface BusinessInquiryRecord {
  id: string;
  businessName: string;
  ownerName: string;
  mobileNumber: string;
  email: string;
  address: string;
  serviceType: InquiryServiceType;
  notes: string;
  adminNotes?: string;
  status: InquiryStatus;
  createdAt?: Date | null;
  updatedAt?: Date | null;
}

const SESSION_VISIT_KEY = 'dasaram_visit_logged_v1';
const UNIQUE_VISITOR_KEY = 'dasaram_visitor_seen_v1';

function detectDeviceType(): 'mobile' | 'tablet' | 'desktop' {
  if (typeof window === 'undefined') return 'desktop';
  const w = window.innerWidth;
  if (w < 640) return 'mobile';
  if (w < 1024) return 'tablet';
  return 'desktop';
}

function getSafeReferrerHost(): string {
  if (typeof document === 'undefined' || !document.referrer) return 'direct';
  try {
    const parsed = new URL(document.referrer);
    const host = parsed.hostname.trim().toLowerCase();
    if (!host || host === window.location.hostname.toLowerCase()) return 'direct';
    return host.slice(0, 120);
  } catch {
    return 'direct';
  }
}

function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/**
 * Silently records one anonymized visit per browser session into Firestore `/visits`
 * so the owner's standalone panel can view total, daily, and unique visitor counts.
 */
export async function recordSiteVisit(): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    if (window.sessionStorage.getItem(SESSION_VISIT_KEY) === '1') {
      return;
    }
    window.sessionStorage.setItem(SESSION_VISIT_KEY, '1');

    let isNewVisitor = true;
    try {
      if (window.localStorage.getItem(UNIQUE_VISITOR_KEY) === '1') {
        isNewVisitor = false;
      } else {
        window.localStorage.setItem(UNIQUE_VISITOR_KEY, '1');
      }
    } catch {
      // localStorage blocked in strict private mode
    }

    const rawPath = window.location.pathname || '/';
    const pagePath = rawPath.slice(0, 120) || '/';

    await addDoc(collection(db, 'visits'), {
      visitedAt: serverTimestamp(),
      dateKey: getTodayDateKey(),
      pagePath,
      referrerHost: getSafeReferrerHost(),
      deviceType: detectDeviceType(),
      isNewVisitor,
    });
  } catch {
    // Never interrupt or show errors to public website visitors
  }
}

// Validate connectivity to Firestore once on startup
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
