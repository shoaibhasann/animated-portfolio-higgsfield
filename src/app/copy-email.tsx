'use client'

import { useEffect, useState } from 'react'
import { EMAIL } from './site'

export function CopyEmail() {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')

  useEffect(() => {
    if (state !== 'copied') return
    const timer = setTimeout(() => setState('idle'), 2000)
    return () => clearTimeout(timer)
  }, [state])

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setState('copied')
    } catch {
      setState('failed')
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className="button min-w-36 cursor-pointer bg-accent text-on-accent hover:bg-accent-press"
      >
        {state === 'copied' ? 'Copied' : 'Copy address'}
      </button>
      <span role="status" className={state === 'failed' ? 'basis-full text-small' : 'sr-only'}>
        {state === 'copied' && 'Email address copied'}
        {state === 'failed' && `Your browser blocked copying. The address is ${EMAIL}.`}
      </span>
    </>
  )
}
