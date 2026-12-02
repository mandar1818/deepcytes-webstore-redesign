export const GUARDIENT_HERO = {
  id: 'guardient',
  name: 'Guardient',
  publisher: 'Deepcytes Cyber Labs',
  companyLegal: 'DeepCytes Cyber Labs UK',
  priceLabel: 'Free · Contains in-app purchases',
  tagline:
    'Privacy-first mobile security with intelligent threat detection and real-time device insights.',
  icon: '/images/products/guardient.jpg',
  googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.deepcytes.guardient&hl=en_IN',
  stats: [
    { label: '12K Reviews', value: '4.8', highlight: true },
    { label: 'Downloads', value: '50K+' },
    { label: 'Rated For', value: '3+' },
  ],
  tags: ['Tools', 'Security', 'Privacy', 'On-Device', 'Diagnostics'],
}

export const GUARDIENT_SCREENSHOTS = [
  {
    id: 'shot-1',
    src: '/images/guardient/6.webp',
    title: 'Your Phone. Your Control',
    caption: 'Eliminate risky apps instantly with the Risk Overview scanner.',
  },
  {
    id: 'shot-2',
    src: '/images/guardient/7.webp',
    title: 'Data Theft Starts with Permissions',
    caption: 'Inspect per-app risk scores and shut down unauthorized access.',
  },
  {
    id: 'shot-3',
    src: '/images/guardient/8.webp',
    title: 'Sensors are watching',
    caption: 'View permission categories across camera, microphone, contacts, and calls.',
  },
  {
    id: 'shot-4',
    src: '/images/guardient/9.webp',
    title: 'Nothing Runs in the Dark Anymore',
    caption: 'Expose hidden background processes, screen time, and storage usage.',
  },
  {
    id: 'shot-5',
    src: '/images/guardient/10.webp',
    title: 'Full Visibility. Zero Blind Spots.',
    caption: 'Audit every permission and monitor Wi-Fi and mobile data usage per app.',
  },
]

export const GUARDIENT_OVERVIEW = {
  hook: 'Every app wants something. Know what you’re giving away.',
  paragraphs: [
    'Cybercriminals no longer need to hack your phone—they often just need you to install the wrong app.',
    'Guardient helps you expose spyware, risky permissions, suspicious apps, and hidden privacy threats before they become bigger problems. Everything runs locally on your device, so your security stays private.',
  ],
  punchline: 'No cloud. No tracking. No compromises.',
  builtForPrivacy: [
    'No cloud scanning',
    'No account required',
    'No unnecessary background services',
    'No hidden data collection',
    'All analysis happens directly on your device',
  ],
  whatsNew: 'Standard security catalog update.',
  appInfo: [
    { label: 'Version', value: '2.0.0' },
    { label: 'Updated on', value: '5 Oct 2026' },
    { label: 'Released on', value: '12 Jun 2026' },
    { label: 'Platform', value: 'Android (APK & Google Play)' },
  ],
}

export const GUARDIENT_FEATURES = [
  {
    id: 'risk-engine',
    number: '01',
    category: 'Risk & Trust',
    title: 'Dynamic Security & Risk Scoring Engine',
    summary: 'Instantly identify risky apps using advanced security analysis.',
    description:
      'Analyzes every user-installed and system application to calculate an objective security risk score from 0 (Safe) to 100 (Risky).',
  },
  {
    id: 'permission-analytics',
    number: '02',
    category: 'Permissions',
    title: 'Deep Permission Analytics & Abuse Detection',
    summary: 'Spot dangerous permission combinations across Camera, Microphone, Location, and SMS.',
    description:
      'Audits sensitive permissions granted on your device to detect potential privacy leaks and surveillance vectors.',
  },
  {
    id: 'source-audit',
    number: '03',
    category: 'Risk & Trust',
    title: 'Installation Source & Trust Audit',
    summary: 'See which apps came from trusted stores and which were sideloaded.',
    description:
      'Classifies applications based on their origin to prevent side-channel infections and sideloaded malware exploits.',
  },
  {
    id: 'activity-monitor',
    number: '04',
    category: 'Diagnostics',
    title: 'Real-Time App Activity & Screen Time Monitor',
    summary: 'Monitor screen time, storage usage, and data consumption in real time.',
    description:
      'Aggregates screen time, storage consumption, and data traffic of each application for the current day.',
  },
  {
    id: 'diagnostics-dashboard',
    number: '05',
    category: 'Diagnostics',
    title: 'Interactive Luminescent Diagnostics Dashboard',
    summary: 'Immediate visual overview of your device security posture at first launch.',
    description:
      "Provides a premium, state-of-the-art visual overview of your device's security posture at first launch.",
  },
  {
    id: 'component-inspector',
    number: '06',
    category: 'Diagnostics',
    title: 'Granular App Component Inspector',
    summary: "Explore an app's services, activities, receivers, and SDK details.",
    description:
      'Introspects the internal architectural elements of any application installed on your device.',
  },
  {
    id: 'permission-manager',
    number: '07',
    category: 'Permissions',
    title: 'Interactive Permission State Manager',
    summary: 'Review and manage app permissions from one unified control panel.',
    description:
      'Provides a unified, tabbed control panel to view and audit permission allocations per application.',
  },
  {
    id: 'integrity-shield',
    number: '08',
    category: 'Risk & Trust',
    title: 'Native Integrity Shield (Fail-Closed Architecture)',
    summary: 'Built with native security checks to resist tampering.',
    description:
      'Protects app configuration and backend endpoints through C++ native library bindings and package checks.',
  },
]

export const GUARDIENT_DATA_SAFETY = {
  intro:
    'Safety starts with understanding how developers collect and share your data. Data privacy and security practices may vary based on your use, region, and age. The developer provided this information and may update it over time.',
  items: [
    {
      id: 'no-share',
      title: 'No data shared with third parties',
      description:
        "The developer says this app doesn't share user data with other companies or organizations.",
    },
    {
      id: 'no-collect',
      title: 'No data collected',
      description: "The developer says this app doesn't collect user data.",
    },
    {
      id: 'encrypted',
      title: 'Data is encrypted on your device',
      description: 'Your personal app database and configuration files never leave your device.',
    },
  ],
}

export const GUARDIENT_REVIEWS = {
  score: '4.8',
  totalRatingsText: '12,482 ratings',
  breakdown: [
    { stars: 5, percent: 84 },
    { stars: 4, percent: 11 },
    { stars: 3, percent: 3 },
    { stars: 2, percent: 1 },
    { stars: 1, percent: 1 },
  ],
  items: [
    {
      id: 'rev-1',
      author: 'Alex Mercer',
      date: 'July 4, 2026',
      stars: 5,
      comment:
        "Excellent privacy audits. Finally an app that doesn't upload my phone's telemetry to the cloud. The diagnostics are clear and detailed. Highly recommended for power users.",
    },
    {
      id: 'rev-2',
      author: 'Sarah Connor',
      date: 'June 20, 2026',
      stars: 5,
      comment:
        "Simple, clean and powerful. The permission manager maps exactly what apps are listening to or requesting permissions for. It's a lifesaver for device transparency.",
    },
  ],
}

export const GUARDIENT_PRIVACY_POLICY = {
  version: 'Version 2.0 · Effective 30 September 2026',
  company: 'DeepCytes Cyber Labs UK',
  contact: 'mobileapp@dcip.uk',
  inShort:
    "Guardient analyses your device's security on the device itself. Your messages, files, photos, contacts, links you check, and your conversations with the assistant never leave your phone. To tell you which of your apps have known vulnerabilities, we do send a list of the apps installed on your device to our servers, but only after you allow it in the app. If you choose to download the optional AI model, it is fetched from Google's cloud storage. We never sell your data, and there are no advertising or analytics SDKs in this app.",
  sections: [
    {
      number: '01',
      title: 'Who we are',
      paragraphs: [
        'Guardient is published by DeepCytes Cyber Labs UK ("DeepCytes", "we", "us", "our"), a company based in the United Kingdom. For data-protection purposes we are the controller of the personal data described in this policy.',
        'Contact: mobileapp@dcip.uk',
      ],
    },
    {
      number: '02',
      title: 'Scope',
      paragraphs: [
        'This policy covers the Guardient mobile application, including its home-screen widgets, Quick Settings tile and shortcuts, and the DeepCytes services it connects to.',
        'It does not cover the other apps on your device, the websites you open (including any link you choose to open after Guardient has checked it), the DeepCytes webstore where subscriptions are sold, or your app store, each of which has its own privacy policy.',
      ],
    },
    {
      number: '03',
      title: 'What stays on your device',
      paragraphs: [
        'The following are processed locally and are never transmitted to DeepCytes, and never stored on our servers:',
      ],
      bullets: [
        'The security score, risk reasons and recommendations calculated for each app.',
        'Which permissions each app has been granted, and your permission analysis.',
        'Links and QR codes you check, including links opened through Guardient from other apps. The scam checker uses on-device rules and an on-device list of known scam sites; nothing is looked up online.',
        'Message notifications read by the optional scam guard. Their text is examined in memory to extract links, is never written to disk, and is never uploaded. Only the address of a link that was flagged is kept, in your on-device activity timeline.',
        'Your conversations with the Lumi assistant, including chat history.',
        'App usage and data-usage statistics, your activity timeline, and what your widgets show.',
        'Firewall rules and which apps you have blocked. Blocked traffic is dropped on the device.',
        'App integrity checks. Guardient checks on the device whether it has been modified or is being tampered with; the result is not reported to us.',
      ],
      callout: {
        label: 'On-device AI Note',
        text: 'If you enable the optional on-device AI model, it runs locally. Your prompts are not sent to DeepCytes or to any third-party AI provider.',
      },
    },
    {
      number: '04',
      title: 'What we collect when you have an account',
      paragraphs: ['To create and maintain your account and subscription we process:'],
      bullets: [
        'Your name and email address, which you provide at registration.',
        'Your password, which is transmitted over an encrypted connection and stored only in hashed form on our servers. We cannot read it.',
        'A one-time code sent to your email to verify that the address is yours.',
        'A device identifier generated by the app, used to bind your licence to this device and to detect abuse of a single subscription across many devices.',
        'Authentication and refresh tokens, so you are not asked to sign in repeatedly.',
        'Subscription status and expiry. Payment itself is taken on the DeepCytes webstore by our payment provider; the app never sees your card details.',
      ],
      footnote:
        "While you are signed in and the app is open, it periodically contacts our licence service with your device identifier and the app's version number to confirm your subscription is still valid. Like any server, ours also receives your IP address when the app connects; we use it only to deliver the service and protect it from abuse.",
    },
    {
      number: '05',
      title: 'What we send for vulnerability scanning (opt-in only)',
      callout: {
        label: 'Opt-in Notice',
        text: 'This is the one feature that requires information about your device to leave it. Guardient asks for your permission in the app before the first scan and sends nothing until you allow it.',
      },
      paragraphs: [
        'Once you do, to tell you which of your apps and which parts of your operating system have publicly known vulnerabilities (CVEs), the app sends the following to our ZeroWatch service over an encrypted connection:',
      ],
      bullets: [
        'Your device identifier and a device label, such as "Samsung SM-M336BU".',
        'Hardware details: manufacturer, model, CPU architecture, and the chipset vendor and model.',
        'Operating-system details: Android version, API level, security-patch level and kernel version.',
        'A list of installed applications (package name, display name, version name/code, system app flag, and installer store) to match against Android Security Bulletins.',
        'A push token, so we can alert you when a new vulnerability affecting your device is published.',
      ],
      footnote:
        'We use this only to match your software against public vulnerability databases and to notify you. If you prefer not to share your installed app list, choose "Not now" when asked—vulnerability scanning stays off and the rest of Guardient keeps working.',
    },
    {
      number: '06',
      title: 'Downloading the optional AI model',
      paragraphs: [
        "The Lumi assistant works without it, but you can choose to download an on-device AI model (Google's Gemma) in Settings.",
        "The file is downloaded directly from Google Cloud Storage. As with any download, Google receives your IP address and standard request information in order to serve the file; no account details, prompts or other personal data are sent with it. The download runs as a visible foreground task with integrity verification before use.",
      ],
    },
    {
      number: '07',
      title: 'Permissions we ask for, and why',
      paragraphs: [
        'Android requires your consent for each of the following. You may refuse any of them, or withdraw them later in your system settings; only the related feature stops working.',
      ],
      permissionsTable: [
        {
          permission: 'Notifications',
          reason:
            'To alert you about a risky app, a scam link, or a new vulnerability. Alerts only; we never send marketing.',
        },
        {
          permission: 'Usage access',
          reason:
            'To show which apps run, for how long, and which are busy in the background. We read usage totals only, never what you do inside an app. This stays on the device.',
        },
        {
          permission: 'Notification access (optional)',
          reason:
            'So the scam guard can read incoming message notifications and check links inside them. Checked on the device; never uploaded.',
        },
        {
          permission: 'VPN (optional)',
          reason:
            'Android only allows an app to block another app’s network access through a local loopback VPN tunnel ("Block internet" switch). Your traffic is not routed through DeepCytes or any third party, and is not logged.',
        },
        {
          permission: 'Camera',
          reason: 'Used solely to scan QR codes. No image is stored, and none is uploaded.',
        },
        {
          permission: 'Query all packages',
          reason:
            'To see the list of installed apps, which is the basis of the whole security analysis.',
        },
        {
          permission: 'Internet and network state',
          reason: 'To reach the services described in this policy.',
        },
        {
          permission: 'Run at startup',
          reason: 'To restore scheduled security checks after your phone reboots.',
        },
        {
          permission: 'Foreground service',
          reason:
            'To keep the firewall running visibly while it is on, and to show the progress of the AI model download while it runs.',
        },
      ],
    },
  ],
}

export const GUARDIENT_TERMS = {
  version: 'Version 2.0 · Effective 30 September 2026',
  company: 'Guardient by DeepCytes Cyber Labs UK',
  importantNote:
    'Please read sections 6 to 8 (what Guardient is, its limits, and using it at your own risk) and sections 16 to 18 (disclaimers, liability and indemnity). Guardient is a security assistant, not a guarantee: it helps you find and fix risks, but no tool detects every threat, and every decision about your device, your apps, your links and your money remains yours.',
  sections: [
    {
      number: '01',
      title: 'These terms',
      paragraphs: [
        'These Terms of Service are an agreement between you and DeepCytes Cyber Labs UK ("DeepCytes", "we", "us"), a company based in the United Kingdom, and they govern your use of the Guardient application, its widgets, Quick Settings tile and shortcuts, and related services ("Guardient"). By creating an account, or by using Guardient, you agree to them.',
        'Our Privacy Policy is incorporated into these Terms and explains how we handle your data.',
      ],
    },
    {
      number: '02',
      title: 'Eligibility',
      paragraphs: [
        'You must be at least 16 and legally able to enter a contract. If you use Guardient on behalf of an organisation, you confirm you are authorised to bind it, and "you" means that organisation.',
      ],
    },
    {
      number: '03',
      title: 'Your licence to use Guardient',
      paragraphs: [
        'We grant you a personal, limited, non-exclusive, non-transferable, revocable licence to install and use Guardient on devices you own or control, for your own use, for as long as your subscription is valid.',
        'Guardient checks its own integrity on your device. It may refuse to run if it has been modified or re-signed, or if tools are being used to inspect or tamper with it while it runs.',
      ],
      bullets: [
        'Do not copy, modify, translate, or create derivative works of Guardient.',
        'Do not reverse-engineer, decompile or disassemble it, except to the extent permitted by law.',
        'Do not circumvent, disable or tamper with its licensing, security or integrity checks.',
        'Do not rent, lease, lend, sell, sublicense or provide it as a service to third parties.',
        'Do not remove or obscure any proprietary notice or use automated means to overload services.',
      ],
    },
    {
      number: '04',
      title: 'Accounts',
      paragraphs: [
        'You must give accurate registration details and keep them current. You are responsible for your credentials and for activity under your account. Report suspected unauthorised use promptly to mobileapp@dcip.uk. You can delete your account at any time on webstore.deepcytes.io.',
      ],
    },
    {
      number: '05',
      title: 'Subscriptions, billing and cancellation',
      bullets: [
        'Where paid features apply, subscriptions are sold on the DeepCytes webstore or through your app store.',
        'Your licence is bound to the device you sign in on and periodically confirmed with our licence service.',
        'Subscriptions renew automatically unless cancelled before the renewal date; cancellation takes effect at the end of the paid period.',
        'App store purchases are managed and refunded under the respective app store’s terms.',
        'Consumers in the UK and EU have a statutory 14-day right to withdraw from a distance contract.',
      ],
    },
  ],
  tableOfContents: [
    '01 · These terms',
    '02 · Eligibility',
    '03 · Your licence to use Guardient',
    '04 · Accounts',
    '05 · Subscriptions, billing and cancellation',
    '06 · What Guardient is, and what it is not',
    '07 · Limits of specific features',
    '08 · Using Guardient at your own risk',
    '09 · Your responsibilities',
    '10 · Third parties',
    '11 · App store terms',
    '12 · Availability and changes',
    '13 · Beta and optional features',
    '14 · Intellectual property',
    '15 · Feedback',
    '16 · Disclaimers',
    '17 · Limitation of liability',
    '18 · Your indemnity',
    '19 · Suspension and termination',
    '20 · Governing law and where disputes are heard',
    '21 · Resolving a problem first',
    '22 · General',
    '23 · Changes to these terms',
    '24 · Contact',
  ],
}
