export const WHY_SANCTUM_HERO = {
  eyebrow: 'SANCTUM PHILOSOPHY // THE REALITY',
  titleStart: "Most people think they're too small to be targeted.",
  titleHighlight: 'Until they are.',
  subtitle:
    'Your smartphone knows more about you than anyone else. Attackers don’t need to hack everyone—they only need to hack you once.',
}

export const WHY_SANCTUM_PRINCIPLES = [
  {
    id: 'local-first',
    title: 'On-Device Local Analysis',
    description:
      'Security risk scoring, permission audits, link/QR checks, and diagnostics run directly on your device without cloud scanning.',
  },
  {
    id: 'zero-tracking',
    title: 'No Hidden Telemetry',
    description:
      'No advertising or analytics SDKs, no unnecessary background services, and no hidden collection of personal app usage or messages.',
  },
  {
    id: 'sandboxed-controls',
    title: 'Layered Attack-Surface Defense',
    description:
      'Combines BLE tracker sweeping, sandboxed link chain evaluation, AES-256 local vaults, and loopback network controls.',
  },
  {
    id: 'fail-closed',
    title: 'Fail-Closed Integrity Checks',
    description:
      'Native library bindings verify application authenticity locally to resist tampering and protect critical defense components.',
  },
]

export const THREAT_TO_MODULE_MAP = [
  {
    threatCategory: 'SPOOFED IDENTITY',
    threatHeadline: 'Scam calls & AI voice cloning',
    modules: ['Guardient', 'Secure Line'],
    explanation:
      'Audits suspicious call/SMS permission access and secures private organisational communication end-to-end on your phone.',
  },
  {
    threatCategory: 'PHYSICAL BREACH',
    threatHeadline: 'Unlocked phone theft & unauthorized access',
    modules: ['AltSafe', 'LockGuard+'],
    explanation:
      'Protects sensitive files, passwords, and cards in an AES-256 local vault while capturing unauthorized access attempts with instant alerts.',
  },
  {
    threatCategory: 'LOCATION TRACKING',
    threatHeadline: 'Hidden Bluetooth & airwave stalkers',
    modules: ['NoSurveil', 'BlackoutMode'],
    explanation:
      'Sweeps nearby Bluetooth beacons with privacy-first BLE scanning and locks down sensitive camera, microphone, and sensor access.',
  },
  {
    threatCategory: 'GATEWAY EXPLOIT & DATA SPILLAGE',
    threatHeadline: 'Malicious links, sideloaded apps & identity exposure',
    modules: ['Guardient', 'DeepCloak', 'CIB Battleground'],
    explanation:
      'Evaluates links and app installation origins locally, monitors hardware/system diagnostics, and builds practical forensic awareness.',
  },
]
