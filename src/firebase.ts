import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported as isAnalyticsSupported } from 'firebase/analytics';
import {
  addDoc,
  collection,
  initializeFirestore,
  serverTimestamp,
} from 'firebase/firestore';
import {
  INQUIRY_LIMITS,
  type InquiryServiceType,
} from './data/inquiryLimits';

export { INQUIRY_LIMITS };
export type {
  BusinessInquiryRecord,
  InquiryServiceType,
  InquiryStatus,
} from './data/inquiryLimits';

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
  experimentalForceLongPolling: true,
});

// Defer Firebase Analytics until browser is idle so it never slows down page rendering
if (typeof window !== 'undefined') {
  const initAnalytics = () => {
    void isAnalyticsSupported()
      .then((supported) => {
        if (supported) {
          getAnalytics(app);
        }
      })
      .catch(() => {
        // Analytics unavailable in restricted browser contexts
      });
  };
  if ('requestIdleCallback' in window) {
    (window as Window & { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(
      initAnalytics,
    );
  } else {
    globalThis.setTimeout(initAnalytics, 1500);
  }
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
      userId: null,
      email: null,
      emailVerified: null,
      isAnonymous: null,
      tenantId: null,
      providerInfo: [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function submitBusinessInquiry(payload: {
  businessName: string;
  ownerName: string;
  mobileNumber: string;
  serviceType: InquiryServiceType;
  notes: string;
}): Promise<string> {
  const docRef = await addDoc(collection(db, 'inquiries'), {
    businessName: payload.businessName.trim().slice(0, INQUIRY_LIMITS.businessName.max),
    ownerName: payload.ownerName.trim().slice(0, INQUIRY_LIMITS.ownerName.max),
    mobileNumber: payload.mobileNumber.trim().slice(0, INQUIRY_LIMITS.mobileNumber.max),
    serviceType: payload.serviceType,
    notes: payload.notes.trim().slice(0, INQUIRY_LIMITS.notes.max),
    status: 'new' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return docRef.id;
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
