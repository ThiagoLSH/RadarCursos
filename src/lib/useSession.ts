import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from './supabase'

export function useSession() {
  const [session, setSession] = useState<Session | null>(null)
  const [pronto, setPronto] = useState(!supabase)
  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setPronto(true)
    })
    const { data } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => data.subscription.unsubscribe()
  }, [])
  return { session, pronto }
}

const redirectTo = () => `${location.origin}/#/app`

export const entrarComGoogle = () =>
  supabase!.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: redirectTo() } })

export const entrarComEmail = (email: string) =>
  supabase!.auth.signInWithOtp({ email, options: { emailRedirectTo: redirectTo() } })

export const sair = () => supabase!.auth.signOut()
