import { useCallback, useSyncExternalStore } from 'react'

function getInitialMatch(query: string): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia(query).matches
}

function getServerSnapshot(): boolean {
  return false
}

function useMediaQuery(query: string): boolean {
  const subscribe = useCallback((onStoreChange: () => void) => {
    if (typeof window.matchMedia !== 'function') {
      return () => undefined
    }

    const mediaQuery = window.matchMedia(query)
    mediaQuery.addEventListener('change', onStoreChange)
    return () => mediaQuery.removeEventListener('change', onStoreChange)
  }, [query])
  const getSnapshot = useCallback(() => getInitialMatch(query), [query])

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

export function usePrefersReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}

export function useIsLowPower(): boolean {
  return useMediaQuery('(max-width: 768px)')
}

export function useSupportsFinePointer(): boolean {
  return useMediaQuery('(hover: hover) and (pointer: fine)')
}
