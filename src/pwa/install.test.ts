import { describe, expect, it } from 'vitest'
import { detectInstallPlatform, isStandalone } from './install'

describe('install detection', () => {
  it('detects iPhone Safari, including older devices', () => {
    expect(
      detectInstallPlatform({
        userAgent:
          'Mozilla/5.0 (iPhone; CPU iPhone OS 16_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.6 Mobile/15E148 Safari/604.1',
        platform: 'iPhone',
        maxTouchPoints: 5,
      }),
    ).toBe('ios')
  })

  it('detects iPadOS reporting a desktop user agent', () => {
    expect(
      detectInstallPlatform({
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
        platform: 'MacIntel',
        maxTouchPoints: 5,
      }),
    ).toBe('ios')
  })

  it('detects Android and desktop', () => {
    expect(
      detectInstallPlatform({
        userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) Chrome/126',
      }),
    ).toBe('android')
    expect(
      detectInstallPlatform({
        userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)',
        platform: 'MacIntel',
        maxTouchPoints: 0,
      }),
    ).toBe('desktop')
  })

  it('detects standalone from display mode or iOS navigator flag', () => {
    expect(isStandalone({ displayModeStandalone: true })).toBe(true)
    expect(
      isStandalone({ displayModeStandalone: false, navigatorStandalone: true }),
    ).toBe(true)
    expect(isStandalone({ displayModeStandalone: false })).toBe(false)
  })
})
