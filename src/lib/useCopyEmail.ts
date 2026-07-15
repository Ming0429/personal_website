import { useCallback, useEffect, useRef, useState } from 'react'
import { PUBLIC_EMAIL } from './contact'

const TOAST_DURATION_MS = 2800
const CLIPBOARD_TIMEOUT_MS = 700

function copyWithClipboard(value: string): Promise<boolean> {
  return new Promise((resolve) => {
    let settled = false
    const finish = (result: boolean) => {
      if (settled) return
      settled = true
      window.clearTimeout(timeout)
      resolve(result)
    }
    const timeout = window.setTimeout(() => finish(false), CLIPBOARD_TIMEOUT_MS)

    navigator.clipboard.writeText(value).then(
      () => finish(true),
      () => finish(false),
    )
  })
}

function copyWithTextArea(value: string): boolean {
  const textArea = document.createElement('textarea')
  textArea.value = value
  textArea.setAttribute('readonly', '')
  textArea.style.position = 'fixed'
  textArea.style.opacity = '0'
  document.body.appendChild(textArea)
  textArea.select()

  try {
    return document.execCommand('copy')
  } catch {
    return false
  } finally {
    textArea.remove()
  }
}

export function useCopyEmail() {
  const [message, setMessage] = useState<string | null>(null)
  const timerRef = useRef<number | null>(null)

  const showMessage = useCallback((nextMessage: string) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    setMessage(nextMessage)
    timerRef.current = window.setTimeout(() => {
      setMessage(null)
      timerRef.current = null
    }, TOAST_DURATION_MS)
  }, [])

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
  }, [])

  const copyEmail = useCallback(async () => {
    let copied = false

    try {
      if ('clipboard' in navigator) {
        copied = await copyWithClipboard(PUBLIC_EMAIL)
      }
    } catch {
      copied = false
    }

    if (!copied) copied = copyWithTextArea(PUBLIC_EMAIL)

    showMessage(
      copied
        ? `邮箱已复制：${PUBLIC_EMAIL}`
        : `复制失败，请手动复制：${PUBLIC_EMAIL}`,
    )
  }, [showMessage])

  return { copyEmail, message }
}
