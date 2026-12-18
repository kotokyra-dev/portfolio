import { useSyncExternalStore } from 'react'
import type { PlanId } from '../content'
import { trackEvent } from './analytics'

/** Выбранный формат: конкретный пакет или «пока не определился». */
export type PackageSelection = PlanId | 'undecided'

const STORAGE_KEY = 'kotok:package'
const listeners = new Set<() => void>()

function isPlan(value: string | null): value is PlanId {
  return value === 'landing' || value === 'brand' || value === 'shop'
}

function readInitial(): PackageSelection {
  if (typeof window === 'undefined') return 'undecided'
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return isPlan(stored) ? stored : 'undecided'
  } catch {
    return 'undecided'
  }
}

let current: PackageSelection = readInitial()

function emit() {
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot() {
  return current
}

function getServerSnapshot(): PackageSelection {
  return 'undecided'
}

/** Текущий выбранный пакет — общий для карточек, квиза, концептов и формы. */
export function usePackage(): PackageSelection {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

/** Запоминает выбор пакета, чтобы форма заявки подставила его в селект. */
export function selectPackage(next: PackageSelection, source: string) {
  const changed = current !== next
  current = next
  try {
    if (next === 'undecided') window.localStorage.removeItem(STORAGE_KEY)
    else window.localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // Приватный режим или заблокированное хранилище — держим выбор в памяти.
  }
  emit()
  if (changed && next !== 'undecided') trackEvent('package_select', { package: next, source })
}

/** Выбор пакета и мягкая прокрутка к форме заявки. */
export function requestPackage(next: PackageSelection, source: string) {
  selectPackage(next, source)
  const target = document.getElementById('contact')
  if (!target) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}
