import { useCallback, useEffect, useRef, useState } from 'react'
import { usePinKey } from '../security/PinKeyContext'
import { EncryptedToolkitStore } from '../security/encryptedToolkitStore'

export const corePlanItemIds = [
  'contacts',
  'attorney',
  'childcare',
  'pets',
  'medications',
  'documents',
] as const

export const keepPlanItemIds = ['walletCard', 'backup'] as const

export const planItemIds = [...corePlanItemIds, ...keepPlanItemIds] as const

export type PlanItemId = (typeof planItemIds)[number]
export type PlanCompletion = Record<PlanItemId, boolean>

interface StoredPlanChecklist {
  version: 1
  completed: Partial<Record<PlanItemId, boolean>>
}

const PLAN_RECORD_ID = 'plan-checklist-v1'

export const emptyPlanCompletion: PlanCompletion = {
  contacts: false,
  attorney: false,
  childcare: false,
  pets: false,
  medications: false,
  documents: false,
  walletCard: false,
  backup: false,
}

function normalizeCompletion(value: unknown): PlanCompletion {
  if (!value || typeof value !== 'object') return { ...emptyPlanCompletion }
  const record = value as Partial<StoredPlanChecklist>
  if (record.version !== 1 || !record.completed) {
    return { ...emptyPlanCompletion }
  }
  const completed = { ...emptyPlanCompletion }
  for (const id of planItemIds) {
    completed[id] = record.completed[id] === true
  }
  return completed
}

// One open store per unlocked identity, shared across Home/Plan mounts so a
// checklist write started on Plan still lands if the user navigates to Home
// immediately. Pending writes are awaited before the next read.
let cachedStore: {
  profileId: string
  key: CryptoKey
  store: Promise<EncryptedToolkitStore>
} | null = null
const pendingWrites = new Set<Promise<void>>()

function openPlanStore(
  identity: NonNullable<ReturnType<typeof usePinKey>>,
): Promise<EncryptedToolkitStore> {
  if (
    cachedStore?.profileId === identity.profileId &&
    cachedStore.key === identity.key
  ) {
    return cachedStore.store
  }
  const store = EncryptedToolkitStore.open(identity.key, {
    profileId: identity.profileId,
    role: identity.role,
  })
  cachedStore = { profileId: identity.profileId, key: identity.key, store }
  store.catch(() => {
    if (cachedStore?.store === store) cachedStore = null
  })
  return store
}

export type PlanStateStatus = 'loading' | 'ready' | 'error'

export interface PlanState {
  status: PlanStateStatus
  completed: PlanCompletion
  coreDone: number
  coreTotal: number
  saveError: boolean
  retry: () => void
  toggle: (id: PlanItemId) => void
}

export function usePlanState(): PlanState {
  const identity = usePinKey()
  const [status, setStatus] = useState<PlanStateStatus>('loading')
  const [completed, setCompleted] =
    useState<PlanCompletion>(emptyPlanCompletion)
  const [saveError, setSaveError] = useState(false)
  const [reloadCount, setReloadCount] = useState(0)
  const storeRef = useRef<EncryptedToolkitStore | null>(null)
  const completedRef = useRef(completed)
  useEffect(() => {
    completedRef.current = completed
  }, [completed])

  useEffect(() => {
    let cancelled = false
    if (!identity) return

    openPlanStore(identity)
      .then(async (opened) => {
        await Promise.allSettled([...pendingWrites])
        const stored = await opened.get<StoredPlanChecklist>(PLAN_RECORD_ID)
        if (cancelled) return
        storeRef.current = opened
        setCompleted(normalizeCompletion(stored))
        setStatus('ready')
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })

    return () => {
      cancelled = true
      storeRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [identity?.key, identity?.profileId, identity?.role, reloadCount])

  const retry = useCallback(() => {
    setStatus('loading')
    setSaveError(false)
    setReloadCount((count) => count + 1)
  }, [])

  const toggle = useCallback((id: PlanItemId) => {
    const store = storeRef.current
    if (!store) return
    const previous = completedRef.current
    const next = { ...previous, [id]: !previous[id] }
    setCompleted(next)
    setSaveError(false)
    const write = store
      .put<StoredPlanChecklist>(PLAN_RECORD_ID, {
        version: 1,
        completed: next,
      })
      .catch(() => {
        setCompleted(previous)
        setSaveError(true)
      })
      .finally(() => {
        pendingWrites.delete(write)
      })
    pendingWrites.add(write)
  }, [])

  return {
    status: identity ? status : 'error',
    completed,
    coreDone: corePlanItemIds.filter((id) => completed[id]).length,
    coreTotal: corePlanItemIds.length,
    saveError,
    retry,
    toggle,
  }
}
