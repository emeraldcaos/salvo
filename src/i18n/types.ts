export interface LocaleMessages {
  appName: string
  quickExit: string
  pin: {
    setupTitle: string
    confirmTitle: string
    createHint: string
    confirmHint: string
    detailsLabel: string
    detailsNote: string
    deleteLabel: string
    pinDotsLabel: string
    unlockTitle: string
    activeTitle: string
    setupDecoyAction: string
    decoyPinTitle: string
    decoyPinLabel: string
    confirmDecoyPinLabel: string
    decoyPinHint: string
    decoyPinConfigured: string
    pinMismatch: string
    pinAlreadyUsed: string
    inputLabel: string
    inputHint: string
    recoveryWarning: string
    createAction: string
    unlockAction: string
    lockAction: string
    unlocked: string
    invalidPin: string
    incorrectPin: string
    lockout: string
    alreadyConfigured: string
    notConfigured: string
    corruptRecord: string
    unavailable: string
  }
  languageSwitcher: {
    label: string
    languages: Record<string, string>
  }
  pwa: {
    updateAvailable: string
    updateNow: string
    dismissUpdate: string
  }
  welcome: {
    eyebrow: string
    title: string
    description: string
    installTitle: string
    installDescription: string
    installReasons: string[]
    iosSteps: string[]
    androidSteps: string[]
    desktopSteps: string[]
    installButton: string
    installedTitle: string
    installedDescription: string
    continueBrowser: string
    continueWarning: string
    backToInstall: string
  }
  lock: {
    prompt: string
    forgotPin: string
    deleteLabel: string
    pinDotsLabel: string
  }
  nav: {
    label: string
    home: string
    plan: string
    help: string
    alerts: string
    rights: string
    settings: string
  }
  screens: {
    home: { title: string; description: string }
    plan: { title: string; description: string }
    help: { title: string; description: string }
    alerts: { title: string; description: string }
    rights: { title: string; description: string }
    settings: { title: string; description: string }
    verifier: { title: string; description: string }
  }
  home: {
    subtitle: string
    emergencyTitle: string
    emergencyDescription: string
    messagePreviewLabel: string
    messageTemplate: string
    messageEmpty: string
    addContacts: string
    openMessageApp: string
    planTitle: string
    planProgress: string
    planNext: string
    planComplete: string
    viewPlan: string
    rightsTitle: string
    rightsDescription: string
    helpTitle: string
    helpDescription: string
  }
  plan: {
    subtitle: string
    hint: string
    progress: string
    familySection: string
    keepSection: string
    done: string
    todo: string
    markDone: string
    markTodo: string
    privacyNote: string
    items: {
      contacts: { title: string; description: string }
      attorney: { title: string; description: string }
      childcare: { title: string; description: string }
      pets: { title: string; description: string }
      medications: { title: string; description: string }
      documents: { title: string; description: string }
      walletCard: { title: string; description: string }
      backup: { title: string; description: string }
    }
  }
  planState: {
    loading: string
    loadError: string
    saveError: string
    retry: string
  }
  gallery: {
    open: string
    title: string
    intro: string
    tokens: string
    buttons: string
    badges: string
    chips: string
    listRows: string
    progress: string
    keypad: string
    icons: string
    primary: string
    ghost: string
    danger: string
    linkStyled: string
    okBadge: string
    warnBadge: string
    chipLegal: string
    chipFood: string
    chipClinic: string
    rowDone: string
    rowTodo: string
    done: string
    todo: string
    progressLabel: string
    pinDotsLabel: string
    deleteLabel: string
    unlockLabel: string
    ink: string
    mint: string
    amber: string
    cardSampleTitle: string
    cardSampleBody: string
    back: string
  }
}
