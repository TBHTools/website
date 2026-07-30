import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

// Sign-in is Discord-only, matching the launcher. The launcher runs the OAuth
// exchange in its Electron main process; the web app has no callback route yet,
// so when `VITE_DISCORD_CLIENT_ID` is absent we open a preview session instead
// of pretending to authenticate. Every screen that shows account data says so.

const STORAGE_KEY = 'nyx.session'

export interface Session {
  username: string
  avatarUrl: string | null
  /** Bearer token for the backend. Null in a preview session. */
  token: string | null
  /** True when no real OAuth round trip happened. */
  preview: boolean
}

interface SessionContextValue {
  session: Session | null
  /** Whether a real Discord OAuth app is configured for the web client. */
  oauthConfigured: boolean
  signIn: () => void
  signOut: () => void
}

const SessionContext = createContext<SessionContextValue | null>(null)

const DISCORD_CLIENT_ID = import.meta.env.VITE_DISCORD_CLIENT_ID as string | undefined

function read(): Session | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Session) : null
  } catch {
    return null
  }
}

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(() => read())

  useEffect(() => {
    try {
      if (session) localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
      else localStorage.removeItem(STORAGE_KEY)
    } catch {
      // storage can be unavailable (private mode) — session stays in memory
    }
  }, [session])

  const signIn = useCallback(() => {
    if (DISCORD_CLIENT_ID) {
      const params = new URLSearchParams({
        client_id: DISCORD_CLIENT_ID,
        response_type: 'code',
        scope: 'identify',
        redirect_uri: `${window.location.origin}/login`,
      })
      window.location.href = `https://discord.com/oauth2/authorize?${params}`
      return
    }
    setSession({ username: 'Preview user', avatarUrl: null, token: null, preview: true })
  }, [])

  const signOut = useCallback(() => setSession(null), [])

  const value = useMemo(
    () => ({ session, oauthConfigured: Boolean(DISCORD_CLIENT_ID), signIn, signOut }),
    [session, signIn, signOut],
  )

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}

export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext)
  if (!ctx) throw new Error('useSession must be used inside a SessionProvider')
  return ctx
}
