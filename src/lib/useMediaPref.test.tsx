import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  useIsLowPower,
  usePrefersReducedMotion,
  useSupportsFinePointer,
} from './useMediaPref'

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
const LOW_POWER = '(max-width: 768px)'
const FINE_POINTER = '(hover: hover) and (pointer: fine)'

describe('media preference hooks', () => {
  const matches = new Map<string, boolean>()
  const listeners = new Map<string, Set<(event: MediaQueryListEvent) => void>>()

  function setMatch(query: string, next: boolean) {
    matches.set(query, next)
    const event = { matches: next, media: query } as MediaQueryListEvent
    listeners.get(query)?.forEach((listener) => listener(event))
  }

  beforeEach(() => {
    matches.clear()
    listeners.clear()
    matches.set(REDUCED_MOTION, true)
    matches.set(LOW_POWER, false)
    matches.set(FINE_POINTER, true)

    vi.stubGlobal(
      'matchMedia',
      vi.fn((query: string) => ({
        matches: matches.get(query) ?? false,
        media: query,
        onchange: null,
        addEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => {
          const queryListeners = listeners.get(query) ?? new Set()
          queryListeners.add(listener)
          listeners.set(query, queryListeners)
        },
        removeEventListener: (_type: string, listener: (event: MediaQueryListEvent) => void) => {
          listeners.get(query)?.delete(listener)
        },
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('reads the current value for each supported media preference', () => {
    const { result } = renderHook(() => ({
      reducedMotion: usePrefersReducedMotion(),
      lowPower: useIsLowPower(),
      finePointer: useSupportsFinePointer(),
    }))

    expect(result.current).toEqual({
      reducedMotion: true,
      lowPower: false,
      finePointer: true,
    })
  })

  it('updates when a media query changes', () => {
    const { result } = renderHook(() => ({
      reducedMotion: usePrefersReducedMotion(),
      lowPower: useIsLowPower(),
      finePointer: useSupportsFinePointer(),
    }))

    act(() => {
      setMatch(REDUCED_MOTION, false)
      setMatch(LOW_POWER, true)
      setMatch(FINE_POINTER, false)
    })

    expect(result.current).toEqual({
      reducedMotion: false,
      lowPower: true,
      finePointer: false,
    })
  })

  it('falls back to false when matchMedia is unavailable', () => {
    vi.stubGlobal('matchMedia', undefined)

    const { result } = renderHook(() => ({
      reducedMotion: usePrefersReducedMotion(),
      lowPower: useIsLowPower(),
      finePointer: useSupportsFinePointer(),
    }))

    expect(result.current).toEqual({
      reducedMotion: false,
      lowPower: false,
      finePointer: false,
    })
  })
})
