/**
 * BRAND & FUNNEL CONFIGURATION
 * 
 * Update these placeholders with your official social & contact links:
 * - Instagram DM: "https://ig.me/m/yourhandle" or "https://instagram.com/yourhandle"
 * - LinkedIn: "https://linkedin.com/in/yourprofile"
 */
export const INSTAGRAM_DM_URL = "https://ig.me/m/YOUR_INSTAGRAM_HANDLE";
export const LINKEDIN_URL = "https://linkedin.com/in/YOUR_LINKEDIN_PROFILE";

/**
 * Returns the Instagram DM link with optional pre-filled message text.
 * When clicked, opens Instagram with "Booking" pre-populated in the compose field.
 * Fallbacks gracefully to the direct DM conversation if pre-fill is unsupported by the client.
 */
export const getInstagramBookingUrl = (prefilledText = "Booking") => {
  const base = INSTAGRAM_DM_URL.split('?')[0];
  if (!prefilledText) return base;
  return `${base}?text=${encodeURIComponent(prefilledText)}`;
};

export const BRAND_INFO = {
  name: "Haniya Saeed",
  title: "Med Spa Marketing",
  ctaText: "Get Started",
};
