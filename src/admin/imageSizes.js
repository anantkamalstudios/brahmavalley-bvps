/**
 * Per-slot image guidance shown in the admin. Images are NOT resized on the
 * server — instead each slot enforces a maximum file size (KB): uploads over
 * the limit are rejected. The W×H label is a recommendation so images look
 * right; `maxKB` is the hard limit.
 */
export const IMG = {
  BANNER:   { label: '1920 × 600 px (wide banner)',            maxKB: 250 },
  PORTRAIT: { label: 'portrait photo, up to 600 × 800 px',     maxKB: 120 },
  PERSON:   { label: 'square, 500 × 500 px',                   maxKB: 100 },
  ABOUT:    { label: '800 × 600 px',                           maxKB: 120 },
  CARD:     { label: '600 × 400 px',                           maxKB: 100 },
  ACTIVITY: { label: '600 × 400 px',                           maxKB: 100 },
  GALLERY:  { label: '800 × 600 px',                           maxKB: 120 },
  CONTENT:  { label: 'up to 1000 × 700 px',                    maxKB: 150 },
  LOGO:     { label: 'wide logo ~320 × 100 px (transparent PNG)', maxKB: 50 },
};
