export type ScriptPayload = {
  name: string
  code: string
  createdAt: number
}

// Turn a script name into a URL-safe slug: "Mon Script!!" -> "mon-script"
export function slugify(name: string): string {
  return (
    name
      .toLowerCase()
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '') // strip accents
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 40) || 'script'
  )
}

// 5-digit id like the FREE-56597 in the requested link format
export function makeId(): string {
  return String(Math.floor(10000 + Math.random() * 90000))
}

// Build the "FREE-56597-nomduscript" identifier
export function makeSlug(name: string): string {
  return `FREE-${makeId()}-${slugify(name)}`
}

// Base64 (URL-safe) encode/decode that works with unicode + browser/node
function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str)
  let binary = ''
  bytes.forEach((b) => (binary += String.fromCharCode(b)))
  const b64 = typeof btoa !== 'undefined' ? btoa(binary) : Buffer.from(binary, 'binary').toString('base64')
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(b64url: string): string {
  const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/')
  const binary = typeof atob !== 'undefined' ? atob(b64) : Buffer.from(b64, 'base64').toString('binary')
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  return new TextDecoder().decode(bytes)
}

// The script data is packed into the URL hash so the link is fully portable:
// it works on any device / any static host (Cloudflare Pages) without a backend.
export function encodePayload(payload: ScriptPayload): string {
  return toBase64Url(JSON.stringify(payload))
}

export function decodePayload(hash: string): ScriptPayload | null {
  try {
    const clean = hash.replace(/^#/, '')
    if (!clean) return null
    const data = JSON.parse(fromBase64Url(clean))
    if (typeof data.name === 'string' && typeof data.code === 'string') {
      return data as ScriptPayload
    }
    return null
  } catch {
    return null
  }
}

// Local fallback store so the pretty link also resolves on the same browser
const STORE_KEY = 'free-scripts-store'

export function saveLocal(slug: string, payload: ScriptPayload) {
  if (typeof window === 'undefined') return
  try {
    const raw = window.localStorage.getItem(STORE_KEY)
    const store = raw ? JSON.parse(raw) : {}
    store[slug] = payload
    window.localStorage.setItem(STORE_KEY, JSON.stringify(store))
  } catch {
    // ignore quota / disabled storage
  }
}

export function loadLocal(slug: string): ScriptPayload | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(STORE_KEY)
    if (!raw) return null
    const store = JSON.parse(raw)
    return store[slug] ?? null
  } catch {
    return null
  }
}
