export const CURRENCIES = {
  INR: { code: 'INR', symbol: '₹', label: 'INR (₹)' },
  USD: { code: 'USD', symbol: '$', label: 'USD ($)' },
  GBP: { code: 'GBP', symbol: '£', label: 'GBP (£)' },
}

export const HERO_CONTENT = {
  eyebrow: 'EVERYDAY MOBILE SECURITY',
  titleStart: 'Your digital life was never meant to be ',
  titleHighlight: 'public.',
  subtitle:
    'Your smartphone knows more about you than anyone else. Sanctum Core helps keep it that way.',
  primaryCta: 'Protect My Phone',
  secondaryCta: 'Explore the Ecosystem',
  platforms: 'Works on Android & iOS',
  deviceLabel: 'SECURE HOSTED LAYER',
  vectors: [
    {
      id: 'tracking',
      label: 'Tracking Devices',
      summary: 'Detects unauthorized Bluetooth beacons and hidden location trackers nearby.',
      linkedModule: 'NoSurveil',
    },
    {
      id: 'scam-calls',
      label: 'Scam Calls',
      summary: 'Defends against spoofed caller IDs and AI-cloned voice impersonation.',
      linkedModule: 'Guardient',
    },
    {
      id: 'malicious-links',
      label: 'Malicious Links',
      summary: 'Evaluates redirect chains and risky links before payloads can execute.',
      linkedModule: 'Guardient',
    },
    {
      id: 'surveillance',
      label: 'Surveillance',
      summary: 'Locks down camera, microphone, and background sensor abuse.',
      linkedModule: 'BlackoutMode',
    },
    {
      id: 'data-leaks',
      label: 'Data Leaks',
      summary: 'Keeps files, passwords, and communications encrypted locally on device.',
      linkedModule: 'AltSafe',
    },
    {
      id: 'identity',
      label: 'Identity Exposure',
      summary: 'Reduces cross-platform correlation and protects your digital footprint.',
      linkedModule: 'DeepCloak',
    },
  ],
}

export const THREAT_PILLARS = [
  {
    id: 'scam-call',
    title: 'A scam call.',
    subtitle: 'Can empty a bank account.',
    image: '/images/threats/scam_call.png',
    category: 'SPOOFED IDENTITY',
    slides: [
      {
        tag: 'SLIDE 01',
        headline: 'A single spoofed number is all it takes.',
        body: 'Scammers clone bank hotlines and caller IDs to bypass your trust. Once you answer, psychological manipulation does the rest.',
      },
      {
        tag: 'SLIDE 02',
        headline: "The voice on the line isn't human.",
        body: "AI voice cloning can replicate a loved one's voice with just a 3-second audio sample. Sanctum isolates and audits voiceprint telemetry.",
      },
    ],
  },
  {
    id: 'stolen-phone',
    title: 'A stolen phone.',
    subtitle: 'Can expose years of your life.',
    image: '/images/threats/stolen_phone.png',
    category: 'PHYSICAL BREACH',
    slides: [
      {
        tag: 'SLIDE 01',
        headline: 'Your entire life in a pocket-sized vault.',
        body: 'If a thief grabs your unlocked phone, they gain access to passwords, bank apps, photos, and personal identity keys.',
      },
      {
        tag: 'SLIDE 02',
        headline: 'Physical control equals total control.',
        body: 'Without hardware-level compartmentalization, standard device encryption is bypassed within hours of a physical theft.',
      },
    ],
  },
  {
    id: 'tracking-device',
    title: 'A tracking device.',
    subtitle: 'Can follow you home.',
    image: '/images/threats/tracking_device.png',
    category: 'LOCATION TRACKING',
    slides: [
      {
        tag: 'SLIDE 01',
        headline: 'Silent stalkers in your bag.',
        body: 'Modern trackers are tiny, cheap, and easily slipped into a pocket, vehicle, or bag. They broadcast your location every few minutes.',
      },
      {
        tag: 'SLIDE 02',
        headline: 'Sanctum sweeps the airwaves.',
        body: 'Our background scanner logs nearby Bluetooth beacons and alerts you the moment an unrecognized tracking signal follows your coordinates.',
      },
    ],
  },
  {
    id: 'malicious-link',
    title: 'A malicious link.',
    subtitle: 'Can open the door.',
    image: '/images/threats/malicious_link.png',
    category: 'GATEWAY EXPLOIT',
    slides: [
      {
        tag: 'SLIDE 01',
        headline: 'One tap can compromise everything.',
        body: "A phishing link doesn't just steal passwords; it can execute zero-day exploits that silently compromise your OS kernel.",
      },
      {
        tag: 'SLIDE 02',
        headline: 'Redirection chains and payloads.',
        body: 'Attackers wrap malicious scripts in multiple redirects. Sanctum evaluates link chains in a secure sandboxed gateway before they run.',
      },
    ],
  },
  {
    id: 'exposed-identity',
    title: 'An exposed identity.',
    subtitle: 'Can ruin your reputation.',
    image: '/images/threats/exposed_identity.png',
    category: 'DATA SPILLAGE',
    slides: [
      {
        tag: 'SLIDE 01',
        headline: 'Your digital double is for sale.',
        body: 'Data breaches leak your SSN, email, phone number, and physical addresses to the dark web, enabling total identity theft.',
      },
      {
        tag: 'SLIDE 02',
        headline: 'Autonomous identity defense.',
        body: 'Sanctum tracks data breaches, alerts you instantly, and creates containerized aliases for your online profiles to prevent correlation.',
      },
    ],
  },
]

export const SANCTUM_MODULES = [
  {
    id: 'guardient',
    layer: '01',
    name: 'Guardient',
    publisher: 'Deepcytes Cyber Labs',
    description:
      'Privacy-first mobile security with intelligent threat detection and real-time device insights.',
    image: '/images/products/guardient.jpg',
    tags: ['Offline-First', 'Threat Detection', 'Privacy Audit'],
    platforms: ['Android', 'iOS'],
    isFree: true,
    pricingPrefix: 'From',
    prices: { INR: 0, USD: 0, GBP: 0 },
    formattedPrices: { INR: '₹0.00', USD: '$0.00', GBP: '£0.00' },
  },
  {
    id: 'altsafe',
    layer: '02',
    name: 'AltSafe',
    publisher: 'Deepcytes Cyber Labs',
    description:
      'AltSafe is a next-generation, high-security personal vault application designed to protect sensitive files, documents, passwords, credit cards, and notes on mobile devices.',
    image: '/images/products/altsafe.jpg',
    tags: ['Local-First', 'AES-256', 'Audit Engine'],
    platforms: ['Android', 'iOS'],
    isFree: false,
    pricingPrefix: 'From',
    prices: { INR: 499, USD: 5.99, GBP: 4.69 },
    formattedPrices: { INR: '₹499.00', USD: '$5.99', GBP: '£4.69' },
  },
  {
    id: 'secure-line',
    layer: '03',
    name: 'Secure Line',
    publisher: 'Deepcytes Cyber Labs',
    description:
      'SecureLine is a private messenger for organisations. Your messages, calls, photos, voice notes, files and shared locations are end-to-end encrypted on your phone.',
    image: '/images/products/secure-line.webp',
    tags: ['Communication', 'Privacy', 'Security', 'Messaging'],
    platforms: ['Android', 'iOS'],
    isFree: true,
    pricingPrefix: '',
    prices: { INR: 0, USD: 0, GBP: 0 },
    formattedPrices: { INR: 'Free', USD: 'Free', GBP: 'Free' },
  },
  {
    id: 'lockguard',
    layer: '04',
    name: 'LockGuard+',
    publisher: 'Deepcytes Cyber Labs',
    description:
      'Capture unauthorized access attempts with intelligent intruder detection and instant alerts.',
    image: '/images/products/lockguard.jpg',
    tags: ['Intruder Detection', 'Real-Time Alerts', 'Local Storage'],
    platforms: ['Android', 'iOS'],
    isFree: false,
    pricingPrefix: 'From',
    prices: { INR: 499, USD: 5.99, GBP: 4.69 },
    formattedPrices: { INR: '₹499.00', USD: '$5.99', GBP: '£4.69' },
  },
  {
    id: 'nosurveil',
    layer: '05',
    name: 'NoSurveil',
    publisher: 'Deepcytes Cyber Labs',
    description:
      'Detect hidden Bluetooth trackers with intelligent, privacy-first anti-surveillance technology.',
    image: '/images/products/nosurveil.jpg',
    tags: ['Anti-Tracking', 'BLE Scanner', 'Threat Analysis'],
    platforms: ['Android', 'iOS'],
    isFree: false,
    pricingPrefix: 'From',
    prices: { INR: 499, USD: 5.99, GBP: 4.69 },
    formattedPrices: { INR: '₹499.00', USD: '$5.99', GBP: '£4.69' },
  },
  {
    id: 'cib',
    layer: '06',
    name: 'CIB- Cyber Investigations Battleground',
    shortName: 'CIB Battleground',
    publisher: 'Deepcytes Cyber Labs',
    description:
      'Solve cybercrime mysteries. Catch hackers. Become a Cyber Investigator!',
    image: '/images/products/cib.jpg',
    tags: ['Digital Forensics', 'Cyber Training', 'Interactive Cases'],
    platforms: ['Android', 'iOS'],
    isFree: true,
    pricingPrefix: 'From',
    prices: { INR: 0, USD: 0, GBP: 0 },
    formattedPrices: { INR: '₹0.00', USD: '$0.00', GBP: '£0.00' },
  },
  {
    id: 'deepcloak',
    layer: '07',
    name: 'DeepCloak',
    publisher: 'Deepcytes Cyber Labs',
    description:
      'Professional hardware diagnostics, real-time monitoring, and advanced device intelligence.',
    image: '/images/products/deepcloak.jpg',
    tags: ['Hardware Diagnostics', 'System Monitor', 'Threat Intel'],
    platforms: ['Android', 'iOS'],
    isFree: false,
    pricingPrefix: 'From',
    prices: { INR: 499, USD: 5.99, GBP: 4.69 },
    formattedPrices: { INR: '₹499.00', USD: '$5.99', GBP: '£4.69' },
  },
  {
    id: 'blackoutmode',
    layer: '08',
    name: 'BlackoutMode',
    publisher: 'Deepcytes Cyber Labs',
    description:
      'Protect your camera, microphone, and sensitive data with advanced privacy controls.',
    image: '/images/products/blackoutmode.jpg',
    tags: ['Privacy Shield', 'Sensor Lock', 'Secure DNS'],
    platforms: ['Android', 'iOS'],
    isFree: false,
    pricingPrefix: 'From',
    prices: { INR: 499, USD: 5.99, GBP: 4.69 },
    formattedPrices: { INR: '₹499.00', USD: '$5.99', GBP: '£4.69' },
  },
]

export const LEGAL_LINKS = {
  privacy: 'https://webstore.deepcytes.io/privacy',
  terms: 'https://webstore.deepcytes.io/terms',
  corporate: 'https://www.deepcytes.io',
}
