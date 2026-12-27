import type { LocaleMessages } from '../types'

const es: LocaleMessages = {
  appName: 'Notas',
  quickExit: 'Salida rápida',
  pin: {
    setupTitle: 'Crea tu PIN',
    confirmTitle: 'Escríbelo otra vez',
    createHint:
      'Elige 6 dígitos. Este PIN protege tu plan en este teléfono. No lo compartas.',
    confirmHint: 'Escribe los mismos 6 dígitos para confirmar.',
    detailsLabel: 'Cómo te protege el PIN',
    detailsNote:
      'Tu PIN nunca se guarda ni se envía. Después de cinco intentos incorrectos, la aplicación espera antes de permitir más intentos, y la espera crece cada vez.',
    deleteLabel: 'Borrar',
    pinDotsLabel: 'PIN escrito, {count} dígitos',
    unlockTitle: 'Escribe tu PIN',
    activeTitle: 'PIN activo',
    setupDecoyAction: 'Gestionar el segundo PIN',
    decoyPinTitle: 'Configura o cambia el segundo PIN',
    decoyPinLabel: 'Segundo PIN',
    confirmDecoyPinLabel: 'Confirma el segundo PIN',
    decoyPinHint:
      'El segundo PIN abre un perfil separado y vacío. Escribe 6 dígitos distintos del PIN que usaste para desbloquear.',
    decoyPinConfigured: 'PIN guardado.',
    pinMismatch: 'Los PIN no coinciden. Empieza de nuevo.',
    pinAlreadyUsed: 'Usa un PIN distinto del que usaste para desbloquear.',
    inputLabel: 'PIN',
    inputHint: 'Escribe 6 dígitos.',
    recoveryWarning: 'Si olvidas este PIN, tu plan no se podrá recuperar.',
    createAction: 'Crear PIN',
    unlockAction: 'Desbloquear',
    lockAction: 'Bloquear',
    unlocked: 'Desbloqueado durante esta sesión.',
    invalidPin: 'Escribe 6 dígitos.',
    incorrectPin: 'Ese PIN no funcionó. Inténtalo de nuevo.',
    lockout:
      'Hubo demasiados intentos incorrectos. Inténtalo de nuevo en {seconds} segundos.',
    alreadyConfigured: 'Ya existe un PIN en este dispositivo.',
    notConfigured: 'No hay un PIN en este dispositivo.',
    corruptRecord: 'No se pueden leer los datos guardados del PIN.',
    unavailable: 'El almacenamiento local seguro no está disponible.',
  },
  languageSwitcher: {
    label: 'Idioma',
    languages: {
      en: 'Inglés',
      es: 'Español',
    },
  },
  pwa: {
    updateAvailable: 'Hay una actualización lista para instalar.',
    updateNow: 'Actualizar ahora',
    dismissUpdate: 'Ahora no',
  },
  welcome: {
    eyebrow: 'Bienvenida y bienvenido',
    title: 'El apoyo claro empieza aquí.',
    description:
      'Un espacio con información práctica para las personas inmigrantes y sus comunidades.',
    installTitle: 'Primero, agrégala a tu pantalla de inicio',
    installDescription:
      'Instálala antes de crear tu PIN, para que tu plan se guarde en la aplicación instalada.',
    installReasons: [
      'Funciona sin conexión, incluso sin señal.',
      'Aparece en tu pantalla de inicio como Notas.',
      'Sin cuenta. Nada se sube.',
    ],
    iosSteps: [
      'Toca el botón Compartir en la barra de tu navegador.',
      'Desplázate hacia abajo y toca «Añadir a pantalla de inicio».',
      'Toca «Añadir».',
      'Abre Notas desde tu pantalla de inicio y continúa allí.',
    ],
    androidSteps: [
      'Toca el menú del navegador (⋮).',
      'Toca «Instalar aplicación» o «Añadir a pantalla de inicio».',
      'Abre Notas desde tu pantalla de inicio y continúa allí.',
    ],
    desktopSteps: [
      'Abre esta página en tu teléfono para instalarla allí.',
      'En tu teléfono, agrégala a la pantalla de inicio antes de crear tu PIN.',
    ],
    installButton: 'Instalar en este teléfono',
    installedTitle: 'Instalada',
    installedDescription:
      'Abre Notas desde tu pantalla de inicio y continúa allí.',
    continueBrowser: 'Continuar en este navegador',
    continueWarning:
      'Puedes continuar aquí, pero borrar los datos del navegador puede borrar tu plan.',
    backToInstall: 'Volver a los pasos de instalación',
  },
  lock: {
    prompt: 'Escribe tu PIN',
    forgotPin: '¿Olvidaste tu PIN? No se pueden recuperar los datos.',
    deleteLabel: 'Borrar',
    pinDotsLabel: 'PIN escrito, {count} dígitos',
  },
  nav: {
    label: 'Principal',
    home: 'Inicio',
    plan: 'Plan',
    help: 'Ayuda',
    alerts: 'Alertas',
    rights: 'Derechos',
    settings: 'Ajustes',
  },
  screens: {
    home: {
      title: 'Inicio',
      description: 'Aquí estarán tus herramientas de emergencia y tu plan.',
    },
    plan: {
      title: 'Plan',
      description: 'Aquí estará tu lista de preparación en el dispositivo.',
    },
    help: {
      title: 'Buscar ayuda',
      description: 'Aquí estará el directorio de ayuda local.',
    },
    alerts: {
      title: 'Alertas',
      description: 'Aquí estarán las alertas verificadas cercanas.',
    },
    rights: {
      title: 'Conoce tus derechos',
      description: 'Aquí estarán los guiones y la tarjeta para mostrar.',
    },
    settings: {
      title: 'Ajustes y privacidad',
      description: 'Aquí estarán el PIN, el borrado y la privacidad.',
    },
    verifier: {
      title: 'Cola de verificación',
      description:
        'Revisión solo por invitación. Esta ruta no está en la barra.',
    },
  },
  home: {
    subtitle: 'Tu plan, guardado en este teléfono.',
    emergencyTitle: 'Mensaje de emergencia',
    emergencyDescription:
      'Ten listo un mensaje corto para las personas de más confianza.',
    messagePreviewLabel: 'Vista previa del mensaje',
    messageTemplate:
      'Necesito ayuda. Por favor contacta a mi abogado y revisa cómo está mi familia.',
    messageEmpty:
      'Tu mensaje aparecerá aquí después de agregar contactos de emergencia.',
    addContacts: 'Agregar contactos de emergencia',
    openMessageApp: 'Abrir la aplicación de mensajes',
    planTitle: 'El plan de tu familia',
    planProgress: '{done} de {total} listos',
    planNext: 'Siguiente: {item}',
    planComplete:
      'Tu plan principal está completo. Revísalo cuando algo cambie.',
    viewPlan: 'Ver el plan',
    rightsTitle: 'Conoce tus derechos',
    rightsDescription: 'Qué decir, según la situación',
    helpTitle: 'Buscar ayuda',
    helpDescription: 'Ayuda legal y apoyo familiar',
  },
  plan: {
    subtitle: 'Una lista tranquila para tu familia.',
    hint: 'Toca una fila para marcarla lista o pendiente.',
    progress: '{done} de {total} listos',
    familySection: 'Plan familiar',
    keepSection: 'Lleva contigo',
    done: 'Listo',
    todo: 'Pendiente',
    markDone: 'Marcar listo',
    markTodo: 'Marcar pendiente',
    privacyNote: 'Tu plan permanece en este teléfono, cifrado. Nada se sube.',
    items: {
      contacts: {
        title: 'Contactos de emergencia',
        description: 'Quién recibe primero tu mensaje de emergencia.',
      },
      attorney: {
        title: 'Abogado',
        description: 'Un abogado con licencia o representante acreditado.',
      },
      childcare: {
        title: 'Recogida de niños',
        description: 'Quién puede recoger a tus hijos si tú no puedes.',
      },
      pets: {
        title: 'Mascotas',
        description: 'Quién tiene una llave y notas para alimentarlas.',
      },
      medications: {
        title: 'Medicamentos',
        description: 'Medicamentos, dosis y farmacia para tu familia.',
      },
      documents: {
        title: 'Ubicación de documentos',
        description: 'Dónde están los pasaportes y papeles importantes.',
      },
      walletCard: {
        title: 'Tarjeta para la billetera',
        description:
          'Una tarjeta impresa con contactos clave. Márcala lista después de imprimirla.',
      },
      backup: {
        title: 'Copia cifrada',
        description:
          'Una copia protegida de tu plan. Márcala lista después de guardarla.',
      },
    },
  },
  planState: {
    loading: 'Abriendo tu plan cifrado…',
    loadError: 'No se pudo abrir tu plan en este teléfono.',
    saveError: 'No se pudo guardar ese cambio. Inténtalo de nuevo.',
    retry: 'Intentar de nuevo',
  },
  gallery: {
    open: 'Abrir la galería de componentes',
    title: 'Galería de componentes',
    intro:
      'Tokens de diseño y piezas de interfaz de las maquetas. Todos los recursos se cargan desde esta aplicación.',
    tokens: 'Tokens de color',
    buttons: 'Botones',
    badges: 'Insignias',
    chips: 'Chips',
    listRows: 'Filas de lista',
    progress: 'Barra de progreso',
    keypad: 'Teclado',
    icons: 'Iconos de línea',
    primary: 'Acción principal',
    ghost: 'Acción secundaria',
    danger: 'Borrar todos los datos ahora',
    linkStyled: 'Enlace con estilo de botón',
    okBadge: 'Listo',
    warnBadge: 'Pendiente',
    chipLegal: 'Ayuda legal',
    chipFood: 'Comida',
    chipClinic: 'Clínica',
    rowDone: 'Contactos de emergencia',
    rowTodo: 'Medicamentos',
    done: 'Listo',
    todo: 'Pendiente',
    progressLabel: 'Tu plan',
    pinDotsLabel: 'Longitud del PIN hasta ahora',
    deleteLabel: 'Borrar',
    unlockLabel: 'Desbloquear',
    ink: 'Fondo tinta',
    mint: 'Menta principal',
    amber: 'Ámbar de aviso',
    cardSampleTitle: 'Tarjeta',
    cardSampleBody: 'Superficie elevada sobre tinta.',
    back: 'Atrás',
  },
}

export default es
