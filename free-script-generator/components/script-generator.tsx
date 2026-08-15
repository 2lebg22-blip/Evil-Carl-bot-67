'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  makeSlug,
  encodePayload,
  saveLocal,
  type ScriptPayload,
} from '@/lib/scripts'

export function ScriptGenerator({ onLogout }: { onLogout: () => void }) {
  const [name, setName] = useState('')
  const [code, setCode] = useState('')
  const [link, setLink] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState<string | null>(null)

  function generate() {
    setError(null)
    setCopied(false)

    if (!name.trim()) {
      setError('Donne un nom à ton script.')
      return
    }
    if (!code.trim()) {
      setError('Colle le contenu de ton script.')
      return
    }

    const slug = makeSlug(name)
    const payload: ScriptPayload = {
      name: name.trim(),
      code,
      createdAt: Date.now(),
    }

    saveLocal(slug, payload)

    const origin =
      typeof window !== 'undefined' ? window.location.origin : ''
    // The payload lives in the URL hash -> the link is portable on any host.
    const url = `${origin}/public/${slug}#${encodePayload(payload)}`
    setLink(url)
  }

  async function copy() {
    if (!link) return
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setError('Copie impossible, sélectionne le lien manuellement.')
    }
  }

  function reset() {
    setName('')
    setCode('')
    setLink(null)
    setError(null)
    setCopied(false)
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4 py-8">
      <header className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h1 className="font-sans text-2xl font-bold tracking-tight text-primary sm:text-3xl">
            FREE SCRIPTS GENERATOR
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Entre ton script, génère, partage le lien.
          </p>
        </div>
        <Button
          variant="ghost"
          className="h-8 shrink-0 px-2 text-xs text-muted-foreground hover:text-foreground"
          onClick={onLogout}
        >
          Déconnexion
        </Button>
      </header>

      <div className="flex flex-col gap-5 rounded-lg border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="script-name"
            className="text-xs font-medium uppercase tracking-widest text-muted-foreground"
          >
            Nom du script
          </label>
          <input
            id="script-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="mon-super-script"
            className="h-11 rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-ring focus:ring-2 focus:ring-ring/30"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="script-code"
            className="text-xs font-medium uppercase tracking-widest text-muted-foreground"
          >
            Contenu du script
          </label>
          <textarea
            id="script-code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={"-- colle ton script ici\nprint('hello world')"}
            rows={10}
            spellCheck={false}
            className="resize-y rounded-md border border-input bg-background p-3 text-sm leading-relaxed text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-ring focus:ring-2 focus:ring-ring/30"
          />
        </div>

        {error && (
          <p className="text-sm text-destructive" role="alert">
            {error}
          </p>
        )}

        <Button
          className="h-12 w-full text-base font-semibold"
          onClick={generate}
        >
          Générer le lien
        </Button>
      </div>

      {link && (
        <div className="mt-6 flex flex-col gap-3 rounded-lg border border-primary/40 bg-primary/5 p-5">
          <p className="text-xs font-medium uppercase tracking-widest text-primary">
            Lien généré
          </p>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <code className="min-w-0 flex-1 truncate rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground">
              {link}
            </code>
            <div className="flex gap-2">
              <Button
                variant="secondary"
                className="h-10 shrink-0"
                onClick={copy}
              >
                {copied ? 'Copié !' : 'Copier'}
              </Button>
              <Button
                variant="outline"
                className="h-10 shrink-0 bg-transparent"
                onClick={reset}
              >
                Nouveau
              </Button>
            </div>
          </div>
          <a
            href={link}
            target="_blank"
            rel="noreferrer"
            className="text-sm text-primary underline underline-offset-4 hover:opacity-80"
          >
            Ouvrir le lien →
          </a>
        </div>
      )}

      <p className="mt-auto pt-8 text-center text-xs text-muted-foreground">
        Le script est encodé dans le lien : il fonctionne partout, même en
        statique sur Cloudflare Pages.
      </p>
    </main>
  )
}
