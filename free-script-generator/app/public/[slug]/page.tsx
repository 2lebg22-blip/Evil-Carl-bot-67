'use client'

import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { decodePayload, loadLocal, type ScriptPayload } from '@/lib/scripts'

export default function PublicScriptPage() {
  const params = useParams<{ slug: string }>()
  const slug = typeof params?.slug === 'string' ? params.slug : ''

  const [payload, setPayload] = useState<ScriptPayload | null>(null)
  const [ready, setReady] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    // 1) Prefer the data packed in the URL hash (portable across devices).
    const fromHash = decodePayload(window.location.hash)
    if (fromHash) {
      setPayload(fromHash)
      setReady(true)
      return
    }
    // 2) Fallback to this browser's local store.
    setPayload(loadLocal(slug))
    setReady(true)
  }, [slug])

  async function copy() {
    if (!payload) return
    try {
      await navigator.clipboard.writeText(payload.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ignore
    }
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-4 py-8">
      <header className="mb-6 flex items-center justify-between gap-4">
        <a
          href="/"
          className="font-sans text-sm font-bold text-primary hover:opacity-80"
        >
          ← FREE SCRIPTS GENERATOR
        </a>
        <span className="font-mono text-xs text-muted-foreground truncate max-w-[45%]">
          {slug}
        </span>
      </header>

      {!ready ? (
        <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
          Chargement...
        </div>
      ) : !payload ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
          <p className="font-sans text-xl font-bold">Script introuvable</p>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Ce lien est invalide, incomplet, ou le script n&apos;existe pas sur
            cet appareil.
          </p>
          <Button asChild variant="outline" className="mt-2 bg-transparent">
            <a href="/">Générer un script</a>
          </Button>
        </div>
      ) : (
        <div className="flex flex-1 flex-col">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="font-sans text-2xl font-bold tracking-tight text-balance">
                {payload.name}
              </h1>
              <p className="mt-1 text-xs text-muted-foreground">
                Créé le{' '}
                {new Date(payload.createdAt).toLocaleDateString('fr-FR', {
                  day: '2-digit',
                  month: 'long',
                  year: 'numeric',
                })}
              </p>
            </div>
            <Button variant="secondary" className="h-10" onClick={copy}>
              {copied ? 'Copié !' : 'Copier le script'}
            </Button>
          </div>

          <pre className="flex-1 overflow-auto rounded-lg border border-border bg-card p-4 text-sm leading-relaxed text-foreground">
            <code>{payload.code}</code>
          </pre>
        </div>
      )}
    </main>
  )
}
