'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

type Provider = 'google' | 'apple' | 'guest'

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.24 1.4-.96 2.6-2.05 3.4v2.8h3.3c1.94-1.8 3.05-4.4 3.05-7.5 0-.7-.06-1.4-.18-2z"
      />
      <path
        fill="#4285F4"
        d="M12 22c2.7 0 4.96-.9 6.62-2.4l-3.3-2.8c-.9.6-2.06 1-3.32 1-2.55 0-4.7-1.7-5.48-4.1H3.1v2.9C4.75 19.8 8.1 22 12 22z"
      />
      <path
        fill="#FBBC05"
        d="M6.52 13.7c-.2-.6-.32-1.2-.32-1.9s.12-1.3.32-1.9V7H3.1A9.98 9.98 0 0 0 2 11.8c0 1.6.38 3.1 1.1 4.4z"
      />
      <path
        fill="#34A853"
        d="M12 5.8c1.47 0 2.78.5 3.82 1.5l2.86-2.86C16.96 2.9 14.7 2 12 2 8.1 2 4.75 4.2 3.1 7.4L6.52 10c.78-2.4 2.93-4.2 5.48-4.2z"
      />
    </svg>
  )
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
      <path d="M16.37 12.34c-.02-2.02 1.65-2.99 1.72-3.04-0.94-1.37-2.4-1.56-2.92-1.58-1.24-.13-2.42.73-3.05.73-.63 0-1.6-.71-2.63-.69-1.35.02-2.6.79-3.3 2-1.4 2.44-.36 6.05 1.01 8.03.67.97 1.47 2.06 2.51 2.02 1.01-.04 1.39-.65 2.61-.65 1.22 0 1.56.65 2.63.63 1.09-.02 1.78-.99 2.44-1.96.77-1.12 1.09-2.21 1.11-2.27-.02-.01-2.13-.82-2.15-3.25zM14.4 5.9c.56-.68.94-1.62.83-2.56-.81.03-1.79.54-2.37 1.22-.52.6-.98 1.56-.86 2.48.9.07 1.83-.46 2.4-1.14z" />
    </svg>
  )
}

export function LoginScreen({
  onLogin,
}: {
  onLogin: (provider: Provider) => void
}) {
  const [loading, setLoading] = useState<Provider | null>(null)

  function handle(provider: Provider) {
    setLoading(provider)
    // Simulated auth handshake — swap for real OAuth if you add a backend.
    setTimeout(() => onLogin(provider), 650)
  }

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="mb-8 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
            [ access required ]
          </p>
          <h1 className="mt-3 font-sans text-2xl font-bold text-balance">
            Connecte un compte pour continuer
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Choisis un fournisseur pour accéder au générateur de scripts.
          </p>
        </div>

        <div className="flex flex-col gap-3 rounded-lg border border-border bg-card p-5">
          <Button
            variant="outline"
            className="h-12 w-full justify-start gap-3 bg-secondary text-secondary-foreground hover:bg-accent"
            disabled={loading !== null}
            onClick={() => handle('google')}
          >
            <GoogleIcon />
            <span className="font-sans">
              {loading === 'google' ? 'Connexion...' : 'Continuer avec Google'}
            </span>
          </Button>

          <Button
            variant="outline"
            className="h-12 w-full justify-start gap-3 bg-secondary text-secondary-foreground hover:bg-accent"
            disabled={loading !== null}
            onClick={() => handle('apple')}
          >
            <AppleIcon />
            <span className="font-sans">
              {loading === 'apple' ? 'Connexion...' : 'Continuer avec Apple'}
            </span>
          </Button>

          <div className="my-1 flex items-center gap-3 text-xs text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            ou
            <span className="h-px flex-1 bg-border" />
          </div>

          <Button
            variant="ghost"
            className="h-10 w-full text-muted-foreground hover:text-foreground"
            disabled={loading !== null}
            onClick={() => handle('guest')}
          >
            {loading === 'guest' ? 'Connexion...' : 'Continuer sans compte'}
          </Button>
        </div>

        <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
          En continuant, tu acceptes les conditions bidon de ce site.
        </p>
      </div>
    </main>
  )
}
