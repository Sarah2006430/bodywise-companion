// Everything is saved only in this browser (no server). The "login" is a
// profile kept on this device, not a real account with a password.
import { getProduct } from './data/products.js';
const KEY = 'bw-companion-v1';

export const DEFAULT_SETTINGS = { checkinDay: 0, largeText: false }; // 0 = Sunday

export const EMPTY = {
  profile: null, // { name, ageRange, boughtOn, createdAt }
  loggedIn: false,
  settings: DEFAULT_SETTINGS,
  productId: null,
  answers: {},
  result: null,
  startDate: null,
  patchDone: false,
  checkins: [],
  reports: [],
  otherProducts: [],
};

export function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...EMPTY };
    const saved = { ...EMPTY, ...JSON.parse(raw) };
    // Drop saved data from older versions that no longer fits the app.
    if (saved.productId && !getProduct(saved.productId)) return { ...EMPTY };
    if (!Array.isArray(saved.checkins) || !Array.isArray(saved.reports)) return { ...EMPTY };
    if (!Array.isArray(saved.otherProducts)) saved.otherProducts = [];
    saved.settings = { ...DEFAULT_SETTINGS, ...(saved.settings || {}) };
    if (!saved.profile || typeof saved.profile.name !== 'string') {
      saved.profile = null;
      saved.loggedIn = false;
    }
    return saved;
  } catch {
    return { ...EMPTY };
  }
}

export function save(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    return true;
  } catch {
    return false; // storage full or blocked: app still works for this session
  }
}

export function clear() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* ignore */
  }
}

// Shrink a photo so it fits in browser storage.
export function resizePhoto(file, max = 360) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL('image/jpeg', 0.7));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Could not read photo'));
    };
    img.src = url;
  });
}
