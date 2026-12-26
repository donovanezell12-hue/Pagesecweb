// PageSecretary config. ALL business facts live here (phone, email, website, payment handles, version).
// Never put secret API keys here: this file is readable by anyone who opens the site.
// To change your number or email, edit it here once and upload this file. Nothing else needs touching.

// Put your Cloudflare Worker URL between the quotes (no slash at the end).
window.PS_AI_ENDPOINT = "https://ps-ai.donovanezell12.workers.dev";

window.PS_CONFIG = {
  // ── Business Info ─────────────────────────────────────────────
  // EDITION: 'owner' = your private version. 'public' = customer version.
  // For a customer version, ship config.public.js as config.js. NEVER ship this file. See PUBLIC_EDITION_CHECKLIST.txt.
  EDITION:       'owner',
  BUSINESS_NAME: 'Jax Best Handyman',
  OWNER_NAME:    'Donovan Lefebvre',
  PHONE:         '(904) 526-6880',
  PHONE_RAW:     '9045266880',
  CALL_PHONE:    '(904) 526-6880',   // ← call line
  CALL_RAW:      '9045266880',
  TEXT_PHONE:    '(904) 526-6880',   // ← text/quote line
  TEXT_RAW:      '9045266880',
  WEBSITE:       'https://jaxhandymanfl.com/',
  LOCATION:      'Jacksonville, FL',
  MY_EMAIL:      'donovanezell12@gmail.com',   // main: job emails go here
  MY_EMAIL_2:    'hdaiofficial@gmail.com',     // secondary, on hold: shown on My Info only

  // ── AI Config ─────────────────────────────────────────────────
  CLAIM: 'Verified on TaskRabbit. Previously 5-star rated on Angi and Wayfair.',  // change here once, used in every post prompt
  GOOGLE_CLIENT_ID: '705155889984-n4r2lpj3en301o0b5ak3tkad6tnngpa5.apps.googleusercontent.com',  // paste your Google OAuth Client ID here to turn on the Google Photos button
  AI_ENDPOINT:   (window.PS_AI_ENDPOINT || '/ai'),   // set in config.js (Cloudflare Worker URL)
  AI_MODEL:      'claude-sonnet-4-6',
  AI_MAX_TOKENS: 1000,

  // ── EmailJS Config (free — emailjs.com) ───────────────────────
  // Step 1: Go to emailjs.com → sign up free
  // Step 2: Add Service → connect your Gmail → copy Service ID below
  // Step 3: Create Template → copy Template ID below
  // Step 4: Account → API Keys → copy Public Key below
  EMAILJS_SERVICE_ID:  'service_zpixx93',
  EMAILJS_TEMPLATE_ID: 'template_ez3pg7u',
  EMAILJS_PUBLIC_KEY:  'KshW4oBc-AOIE5E47',

  // ── App settings ──────────────────────────────────────────────
  APP_VERSION:   '2.1.16-services',
  STORAGE_KEY:   'ps_v2_data',

  // ── Payment methods ───────────────────────────────────────────
  PAYMENT_METHODS: 'Chime · Cash App · Venmo · PayPal',
  CHIME:    '$Donovan-lefebvre-1',
  CASHAPP:  '$donovanezell',
  VENMO:    '@donovan-lefebvre',
  PAYPAL:   'Donlefebvre',
};
