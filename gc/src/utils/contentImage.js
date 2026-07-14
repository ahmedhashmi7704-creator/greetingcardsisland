// Shared helper for resolving admin-uploaded page images (SVG only).
// Page content is stored as freeform JSON per page_key (see ContentContext).
// An image field on that JSON just holds the uploaded filename, e.g.
//   { heading: "...", heroImage: "1750000000-123456.svg" }
// This resolves that filename to a full URL, with a fallback to the page's
// original bundled asset so pages still look right before an admin uploads
// a replacement.

export const API = "http://localhost:5000";

/**
 * @param {string|undefined} filename - filename stored in page content (or undefined/empty)
 * @param {string} fallback - imported local asset to use if no admin image is set
 * @returns {string} a URL usable in <img src>
 */
export function getContentImageUrl(filename, fallback) {
  if (!filename) return fallback || "";
  return `${API}/uploads/${filename}`;
}
