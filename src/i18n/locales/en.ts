import type { LocaleMessages } from '../types'

const en: LocaleMessages = {
  appName: 'Notes',
  quickExit: 'Quick exit',
  pin: {
    setupTitle: 'Create your PIN',
    confirmTitle: 'Enter it again',
    createHint:
      'Choose 6 digits. This PIN protects your plan on this phone. Do not share it.',
    confirmHint: 'Enter the same 6 digits to confirm.',
    detailsLabel: 'How the PIN protects you',
    detailsNote:
      'Your PIN is never saved or sent. After five incorrect tries, the app waits before allowing more tries, and the wait grows each time.',
    deleteLabel: 'Delete',
    pinDotsLabel: 'PIN entered, {count} digits',
    unlockTitle: 'Enter your PIN',
    activeTitle: 'PIN active',
    setupDecoyAction: 'Manage second PIN',
    decoyPinTitle: 'Set up or change the second PIN',
    decoyPinLabel: 'Second PIN',
    confirmDecoyPinLabel: 'Confirm second PIN',
    decoyPinHint:
      'The second PIN opens a separate empty profile. Enter 6 digits different from the PIN you used to unlock.',
    decoyPinConfigured: 'PIN saved.',
    pinMismatch: 'The PINs do not match. Start again.',
    pinAlreadyUsed: 'Use a different PIN from the one you used to unlock.',
    inputLabel: 'PIN',
    inputHint: 'Enter 6 digits.',
    recoveryWarning: 'If you forget this PIN, your plan cannot be recovered.',
    createAction: 'Create PIN',
    unlockAction: 'Unlock',
    lockAction: 'Lock',
    unlocked: 'Unlocked for this session.',
    invalidPin: 'Enter 6 digits.',
    incorrectPin: 'That PIN did not work. Try again.',
    lockout: 'Too many incorrect attempts. Try again in {seconds} seconds.',
    alreadyConfigured: 'A PIN already exists on this device.',
    notConfigured: 'No PIN is set up on this device.',
    corruptRecord: 'The saved PIN data cannot be read.',
    unavailable: 'Secure local storage is unavailable in this browser.',
  },
  languageSwitcher: {
    label: 'Language',
    languages: {
      en: 'English',
      es: 'Spanish',
    },
  },
  pwa: {
    updateAvailable: 'An update is ready to install.',
    updateNow: 'Update now',
    dismissUpdate: 'Not now',
  },
  welcome: {
    eyebrow: 'Welcome',
    title: 'Clear support starts here.',
    description:
      'A place for practical information for immigrants and their communities.',
    installTitle: 'First, add this to your home screen',
    installDescription:
      'Install it before you create your PIN, so your plan is saved in the installed app.',
    installReasons: [
      'Works offline, even without signal.',
      'Appears on your home screen as Notes.',
      'No account. Nothing is uploaded.',
    ],
    iosSteps: [
      'Tap the Share button in your browser toolbar.',
      'Scroll down and tap “Add to Home Screen.”',
      'Tap “Add.”',
      'Open Notes from your home screen and continue there.',
    ],
    androidSteps: [
      'Tap the browser menu (⋮).',
      'Tap “Install app” or “Add to Home screen.”',
      'Open Notes from your home screen and continue there.',
    ],
    desktopSteps: [
      'Open this page on your phone to install it there.',
      'On your phone, add it to the home screen before creating your PIN.',
    ],
    installButton: 'Install on this phone',
    installedTitle: 'Installed',
    installedDescription:
      'Open Notes from your home screen and continue there.',
    continueBrowser: 'Continue in this browser',
    continueWarning:
      'You can continue here, but clearing browser data can erase your plan.',
    backToInstall: 'Back to install steps',
  },
  lock: {
    prompt: 'Enter your PIN',
    forgotPin: 'Forgot your PIN? Data cannot be recovered.',
    deleteLabel: 'Delete',
    pinDotsLabel: 'PIN entered, {count} digits',
  },
  nav: {
    label: 'Main',
    home: 'Home',
    plan: 'Plan',
    help: 'Help',
    alerts: 'Alerts',
    rights: 'Rights',
    settings: 'Settings',
  },
  screens: {
    home: {
      title: 'Home',
      description: 'Your emergency tools and plan summary will live here.',
    },
    plan: {
      title: 'Plan',
      description: 'Your on-device checklist will live here.',
    },
    help: {
      title: 'Find help',
      description: 'The local help directory will live here.',
    },
    alerts: {
      title: 'Alerts',
      description: 'Nearby verified alerts will live here.',
    },
    rights: {
      title: 'Know your rights',
      description: 'Rights scripts and the officer card will live here.',
    },
    settings: {
      title: 'Settings and privacy',
      description: 'PIN, wipe, and privacy controls will live here.',
    },
    verifier: {
      title: 'Verifier queue',
      description:
        'Invite-only report review. This route is not in the tab bar.',
    },
  },
  home: {
    subtitle: 'Your plan, kept on this phone.',
    emergencyTitle: 'Emergency message',
    emergencyDescription:
      'Keep a short message ready for the people you trust most.',
    messagePreviewLabel: 'Message preview',
    messageTemplate:
      'I need help. Please contact my attorney and check on my family.',
    messageEmpty:
      'Your message will appear here after you add emergency contacts.',
    addContacts: 'Add emergency contacts',
    openMessageApp: 'Open message app',
    planTitle: 'Your family plan',
    planProgress: '{done} of {total} done',
    planNext: 'Next: {item}',
    planComplete: 'Your core plan is complete. Review it when things change.',
    viewPlan: 'View plan',
    rightsTitle: 'Know your rights',
    rightsDescription: 'What to say, by situation',
    helpTitle: 'Find help',
    helpDescription: 'Legal aid and family support',
  },
  plan: {
    subtitle: 'A calm checklist for your family.',
    hint: 'Tap a row to mark it done or to do.',
    progress: '{done} of {total} done',
    familySection: 'Family plan',
    keepSection: 'Keep with you',
    done: 'Done',
    todo: 'To do',
    markDone: 'Mark done',
    markTodo: 'Mark to do',
    privacyNote:
      'Your plan stays on this phone, encrypted. Nothing is uploaded.',
    items: {
      contacts: {
        title: 'Emergency contacts',
        description: 'Who gets your emergency message first.',
      },
      attorney: {
        title: 'Attorney',
        description: 'A licensed attorney or accredited representative.',
      },
      childcare: {
        title: 'Childcare pickup',
        description: 'Who can pick up your children if you cannot.',
      },
      pets: {
        title: 'Pets',
        description: 'Who has a key and feeding notes for your pets.',
      },
      medications: {
        title: 'Medications',
        description: 'Medications, doses, and pharmacy for your family.',
      },
      documents: {
        title: 'Document locations',
        description: 'Where passports and key papers are kept.',
      },
      walletCard: {
        title: 'Wallet card',
        description:
          'A printed card with key contacts. Mark done after you print it.',
      },
      backup: {
        title: 'Encrypted backup',
        description:
          'A protected copy of your plan. Mark done after you save a copy.',
      },
    },
  },
  planState: {
    loading: 'Opening your encrypted plan…',
    loadError: 'Your plan could not be opened on this phone.',
    saveError: 'That change could not be saved. Try again.',
    retry: 'Try again',
  },
  gallery: {
    open: 'Open component gallery',
    title: 'Component gallery',
    intro:
      'Shared design tokens and UI pieces from the Safety PWA mockups. All assets load from this app.',
    tokens: 'Color tokens',
    buttons: 'Buttons',
    badges: 'Badges',
    chips: 'Chips',
    listRows: 'List rows',
    progress: 'Progress bar',
    keypad: 'Keypad',
    icons: 'Line icons',
    primary: 'Primary action',
    ghost: 'Ghost action',
    danger: 'Wipe all data now',
    linkStyled: 'Link styled as a button',
    okBadge: 'Done',
    warnBadge: 'To do',
    chipLegal: 'Legal aid',
    chipFood: 'Food',
    chipClinic: 'Clinic',
    rowDone: 'Emergency contacts',
    rowTodo: 'Medications',
    done: 'Done',
    todo: 'To do',
    progressLabel: 'Your plan',
    pinDotsLabel: 'PIN length so far',
    deleteLabel: 'Delete',
    unlockLabel: 'Unlock',
    ink: 'Ink ground',
    mint: 'Mint primary',
    amber: 'Amber caution',
    cardSampleTitle: 'Card',
    cardSampleBody: 'Raised surface on ink.',
    back: 'Back',
  },
}

export default en
