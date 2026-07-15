interface CopyEmailToastProps {
  message: string | null
}

export function CopyEmailToast({ message }: CopyEmailToastProps) {
  if (!message) return null

  return (
    <div className="copy-toast" role="status" aria-live="polite">
      {message}
    </div>
  )
}

