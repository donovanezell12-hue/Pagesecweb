// PageSecretary config. ALL business facts live here (phone, email, website, payment handles, version).
// Never put secret API keys here: this file is readable by anyone who opens the site.
// To change your number or email, edit it here once and upload this file. Nothing else needs touching.

// Put your Cloudflare Worker URL between the quotes (no slash at the end).
window.PS_AI_ENDPOINT = "https://ps-ai.donovanezell12.workers.dev";

window.PS_CONFIG = {
  // ── Business Info ─────────────────────────────────────────────
  OWNER_NAME:    'Donovan Lefebvre',
  PHONE:         '(904) 526-6880',
  PHONE_RAW:     '9045266880',
  CALL_PHONE:    '(904) 526-6880',   // ← call line
  CALL_RAW:      '9045266880',
  TEXT_PHONE:    '(904) 526-6880',   // ← text/quote line
  TEXT_RAW:      '9045266880',
  WEBSITE:       'https://jaxhandymanfl.com/',
  LOCATION:      'Jacksonville, FL',
  MY_EMAIL:      'hdaiofficial@gmail.com',

  // ── AI Config ─────────────────────────────────────────────────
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
  APP_VERSION:   '2.1.7-config',
  STORAGE_KEY:   'ps_v2_data',

  // ── Payment methods ───────────────────────────────────────────
  PAYMENT_METHODS: 'Chime · Cash App · Venmo · PayPal',
  CHIME:    '$Donovan-lefebvre-1',
  CASHAPP:  '$donovanezell',
  VENMO:    '@donovan-lefebvre',
  PAYPAL:   'Donlefebvre',
};
