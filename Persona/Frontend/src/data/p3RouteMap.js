/**
 * Maps one shared Persona 3 character record to that character's FEMC guide.
 * Shared characters stay single entries in the roster; only their answer guide
 * has separate Reload/Male MC and Portable/FEMC routes.
 */
export const P3_SHARED_FEMC_GUIDE_MAP = Object.freeze({
  "p3-yukari": "p3p-yukari",
  "p3-mitsuru": "p3p-mitsuru",
  "p3-fuuka": "p3p-fuuka",
  "p3-aigis": "p3p-aigis",
  "p3-hidetoshi": "p3p-hidetoshi",
  "p3-bunkichi-mitsuko": "p3p-bunkichi-mitsuko",
  "p3-maiko": "p3p-maiko",
  "p3-bebe": "p3p-bebe",
  "p3-tanaka": "p3p-tanaka",
  "p3-mutatsu": "p3p-mutatsu",
  "p3-akinari": "p3p-akinari",
});

export const P3_SHARED_RELOAD_IDS = new Set(
  Object.keys(P3_SHARED_FEMC_GUIDE_MAP),
);

// These are the old duplicate profile IDs created by the earlier approach.
// The answer-guide records with these keys remain in p3SocialLinkGuideDB.js.
export const P3_DUPLICATE_FEMC_PROFILE_IDS = new Set(
  Object.values(P3_SHARED_FEMC_GUIDE_MAP),
);
