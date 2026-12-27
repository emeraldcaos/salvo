import { createContext, useContext } from 'react'
import type { PinIdentity, PinProfileRole } from './pinKey'

export interface PinKeyContextValue {
  key: CryptoKey
  profileId: string
  role: PinProfileRole
}

const PinKeyContext = createContext<PinKeyContextValue | null>(null)

export function usePinKey(): PinKeyContextValue | null {
  return useContext(PinKeyContext)
}

export type { PinIdentity }

export default PinKeyContext
