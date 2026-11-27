import { useEffect, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/ui/button'

type Status = 'idle' | 'copied' | 'failed'

export function CopyEmail({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>('idle')

  useEffect(() => {
    if (status === 'idle') return
    const timer = window.setTimeout(() => setStatus('idle'), 2200)
    return () => window.clearTimeout(timer)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  return (
    <>
      <Button
        type="button"
        variant="inverse-ghost"
        size="icon"
        onClick={copy}
        aria-label="Copy email address"
        title="Copy email address"
      >
        {status === 'copied' ? <Check className="size-5" /> : <Copy className="size-5" />}
      </Button>
      <span role="status" className="sr-only">
        {status === 'copied' && 'Email address copied to the clipboard.'}
        {status === 'failed' && 'Copying failed. Select the address and copy it manually.'}
      </span>
    </>
  )
}
