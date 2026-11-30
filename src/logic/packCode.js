import { getProduct } from '../data/products.js';

// A pack code is a link like https://<app>/?p=sa-wash-1 (or just the product id).
export function packUrl(productId, origin = window.location.origin) {
  return `${origin}/?p=${encodeURIComponent(productId)}`;
}

export function productFromCode(text) {
  if (!text) return null;
  const raw = String(text).trim();
  try {
    const id = new URL(raw).searchParams.get('p');
    if (id && getProduct(id)) return id;
  } catch {
    /* not a URL */
  }
  return getProduct(raw) ? raw : null;
}
