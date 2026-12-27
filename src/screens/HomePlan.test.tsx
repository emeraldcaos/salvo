import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { translations } from '../i18n'
import PinKeyContext from '../security/PinKeyContext'
import { createPinKey, type PinIdentity } from '../security/pinKey'
import { HomeScreen } from './HomeScreen'
import { PlanScreen } from './PlanScreen'

async function makeIdentity(): Promise<PinIdentity> {
  const created = await createPinKey('123456')
  if (!created.ok) throw new Error('PIN setup failed in test')
  return created
}

function renderWithIdentity(
  identity: PinIdentity,
  screenNode: React.ReactNode,
) {
  return render(
    <PinKeyContext.Provider
      value={{
        key: identity.key,
        profileId: identity.profileId,
        role: identity.role,
      }}
    >
      {screenNode}
    </PinKeyContext.Provider>,
  )
}

describe('Home and Plan screens', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    cleanup()
    localStorage.clear()
  })

  it('starts with an honest empty plan and no fake family data', async () => {
    const identity = await makeIdentity()
    renderWithIdentity(identity, <HomeScreen messages={translations.en} />)

    expect(
      await screen.findByText(
        'Your message will appear here after you add emergency contacts.',
        undefined,
        { timeout: 10000 },
      ),
    ).toBeInTheDocument()
    expect(screen.getByText('0 of 6 done')).toBeInTheDocument()
    expect(screen.queryByText(/demo/i)).toBeNull()
  })

  it('persists checklist completion in encrypted storage', async () => {
    const identity = await makeIdentity()
    const first = renderWithIdentity(
      identity,
      <PlanScreen messages={translations.en} />,
    )

    const contacts = await screen.findByRole('button', {
      name: /Emergency contacts: To do/,
    })
    await waitFor(() => expect(contacts).not.toBeDisabled())
    fireEvent.click(contacts)

    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: /Emergency contacts: Done/ }),
      ).toHaveAttribute('aria-pressed', 'true')
    })
    expect(screen.getByText('1 of 6 done')).toBeInTheDocument()

    first.unmount()
    renderWithIdentity(identity, <HomeScreen messages={translations.en} />)

    expect(
      await screen.findByText(
        'I need help. Please contact my attorney and check on my family.',
        undefined,
        { timeout: 10000 },
      ),
    ).toBeInTheDocument()
    expect(screen.getByText('1 of 6 done')).toBeInTheDocument()
  })
})
