export const GUARDIENT_DEMO_SCREENS = [
  {
    id: 'risk-overview',
    step: '01',
    tab: 'Dashboard',
    title: 'Risk Overview',
    headline: 'Your Phone. Your Control.',
    summary:
      'Calculates an objective 0–100 security risk score across installed and system applications directly on your device.',
    poster: '/images/guardient/6.webp',
    metrics: [
      { label: 'Safe Apps', value: '18', tone: 'emerald' },
      { label: 'Moderate', value: '3', tone: 'amber' },
      { label: 'Risky', value: '1', tone: 'rose' },
    ],
  },
  {
    id: 'app-details',
    step: '02',
    tab: 'Applications',
    title: 'App Risk Analysis',
    headline: 'Data Theft Starts with Permissions.',
    summary:
      'Inspect individual app risk scores, installation source trust, and high-risk permission combinations.',
    poster: '/images/guardient/7.webp',
    sampleScore: 62,
    sampleApp: 'Phone',
    samplePackage: 'com.google.android.dialer',
    riskFactors: [
      {
        title: 'System Integrity',
        detail: 'Preinstalled app audit and native verification status',
      },
      {
        title: 'Permission Combination',
        detail: 'Camera + Microphone + Internet access flagged for review',
      },
      {
        title: 'Installation Source',
        detail: 'Verified store origin vs sideloaded package audit',
      },
    ],
  },
  {
    id: 'permission-list',
    step: '03',
    tab: 'Permissions',
    title: 'Permission Categories',
    headline: 'Sensors are watching. We show you how.',
    summary:
      'Audit which applications can access sensitive device sensors and user data across every Android permission category.',
    poster: '/images/guardient/8.webp',
    categories: [
      { name: 'Body Sensors', detail: 'Tap to inspect granted apps', risk: 'Sensor' },
      { name: 'Camera & Microphone', detail: 'Hardware sensor access audit', risk: 'Sensitive' },
      { name: 'Call Log (Read / Write)', detail: 'Communication history permissions', risk: 'Sensitive' },
      { name: 'Location & Contacts', detail: 'Personal identity & GPS access', risk: 'Privacy' },
    ],
  },
  {
    id: 'app-activity',
    step: '04',
    tab: 'Activity',
    title: 'App Activity Monitor',
    headline: 'Nothing runs in the dark anymore.',
    summary:
      'Track daily screen time, background execution, storage footprint, and network usage in one local timeline.',
    poster: '/images/guardient/9.webp',
    activeTime: '0h 03m',
    storageTotal: '173.7 MB',
    apps: [
      { name: 'Guardient', size: '18 MB', duration: '00:02:57' },
      { name: 'Settings', size: '3 MB', duration: '00:00:21' },
      { name: 'Pixel Launcher', size: '11 MB', duration: '00:00:16' },
      { name: 'Permission controller', size: '804 KB', duration: '00:00:03' },
    ],
  },
  {
    id: 'permissions-audit',
    step: '05',
    tab: 'Permissions',
    title: 'Granular Permission Audit',
    headline: 'Full visibility. Zero blind spots.',
    summary:
      'Review package size, Wi-Fi/mobile data consumption, and every granted permission with direct management controls.',
    poster: '/images/guardient/10.webp',
    packageSize: '72 MB',
    permissions: [
      'Access Wi-Fi State',
      'Call Log (Read)',
      'Camera',
      'Contacts (Read)',
      'Microphone',
      'SMS (Receive)',
      'Access Network State',
    ],
  },
]
