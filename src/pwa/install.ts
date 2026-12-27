import { useEffect, useState } from 'react'

export type InstallPlatform = 'ios' | 'android' | 'desktop'

interface PlatformHints {
  userAgent: string
  platform?: string
  maxTouchPoints?: number
}

export function detectInstallPlatform({
  userAgent,
  platform = '',
  maxTouchPoints = 0,
}: PlatformHints): InstallPlatform {
  if (/iPhone|iPad|iPod/i.test(userAgent)) return 'ios'
  // iPadOS 13+ can report a desktop Mac user agent.
  if (platform === 'MacIntel' && maxTouchPoints > 1) return 'ios'
  if (/Android/i.test(userAgent)) return 'android'
  return 'desktop'
}

interface StandaloneHints {
  displayModeStandalone: boolean
  navigatorStandalone?: boolean
}

export function isStandalone({
  displayModeStandalone,
  navigatorStandalone = false,
}: StandaloneHints): boolean {
  return displayModeStandalone || navigatorStandalone
}

export function currentInstallPlatform(): InstallPlatform {
  return detectInstallPlatform({
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    maxTouchPoints: navigator.maxTouchPoints,
  })
}

export function currentlyStandalone(): boolean {
  return isStandalone({
    displayModeStandalone:
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(display-mode: standalone)').matches,
    navigatorStandalone:
      'standalone' in navigator &&
      Boolean(
        (navigator as Navigator & { standalone?: boolean }).standalone,
      ),
  })
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export function useInstallPrompt() {
  const [promptEvent, setPromptEvent] =
    useState<BeforeInstallPromptEvent | null>(null)
  const [installed, setInstalled] = useState(false)

  useEffect(() => {
    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault()
      setPromptEvent(event as BeforeInstallPromptEvent)
    }
    const onInstalled = () => {
      setInstalled(true)
      setPromptEvent(null)
    }
    window.addEventListener('beforeinstallprompt', onBeforeInstallPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstallPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  async function promptInstall(): Promise<'accepted' | 'dismissed' | 'unavailable'> {
    if (!promptEvent) return 'unavailable'
    const event = promptEvent
    setPromptEvent(null)
    await event.prompt()
    const choice = await event.userChoice
    if (choice.outcome === 'accepted') setInstalled(true)
    return choice.outcome
  }

  return { canPromptInstall: promptEvent !== null, installed, promptInstall }
}
