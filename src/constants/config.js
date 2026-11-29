/**
 * BRAND & FUNNEL CONFIGURATION
 * 
 * Official Social & Booking Links:
 * - Calendly Strategy Call: https://calendly.com/haniyasaeed91/demo-call-with-haniya
 * - Instagram Profile: https://www.instagram.com/by.haniyasaeed_?knvt=MWUyZXIwc2Z3NmgwMQ%3D%3D&utm_source=qr
 * - Instagram DM: https://ig.me/m/by.haniyasaeed_
 */

export const CALENDLY_URL = "https://calendly.com/haniyasaeed91/demo-call-with-haniya";
export const INSTAGRAM_PROFILE_URL = "https://www.instagram.com/by.haniyasaeed_?knvt=MWUyZXIwc2Z3NmgwMQ%3D%3D&utm_source=qr";
export const INSTAGRAM_DM_URL = "https://ig.me/m/by.haniyasaeed_";

/**
 * Returns the Instagram DM link with pre-filled message text.
 * When clicked, opens Instagram DM with "Booking" pre-populated in the compose field.
 */
export const getInstagramBookingUrl = (prefilledText = "Booking") => {
  const base = INSTAGRAM_DM_URL.split('?')[0];
  if (!prefilledText) return base;
  return `${base}?text=${encodeURIComponent(prefilledText)}`;
};

export const BRAND_INFO = {
  name: "Haniya Saeed",
  title: "Med Spa Marketing",
  ctaText: "Booking",
};
