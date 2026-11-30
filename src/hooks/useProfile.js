import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { generatePseudo } from '../lib/pseudo'

// Une seule initialisation pour toute l'application
// (évite de créer deux comptes anonymes en mode développement)
let initPromise = null

function initUser() {
  if (!initPromise) {
    initPromise = (async () => {
      // 1. Session existante ou nouveau compte anonyme
      const { data: sessionData } = await supabase.auth.getSession()
      let user = sessionData.session?.user

      if (!user) {
        const { data, error } = await supabase.auth.signInAnonymously()
        if (error) throw error
        user = data.user
      }

      // 2. Profil existant ou création avec un pseudo automatique
      const { data: existing, error: readError } = await supabase
        .from('profiles')
        .select('id, pseudo')
        .eq('id', user.id)
        .maybeSingle()
      if (readError) throw readError

      if (existing) return { user, profile: existing }

      const { data: created, error: insertError } = await supabase
        .from('profiles')
        .insert({ id: user.id, pseudo: generatePseudo() })
        .select('id, pseudo')
        .single()
      if (insertError) throw insertError

      return { user, profile: created }
    })()

    // En cas d'échec, on autorise un nouvel essai au prochain chargement
    initPromise.catch(() => {
      initPromise = null
    })
  }
  return initPromise
}

export function useProfile() {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true
    initUser()
      .then(({ user, profile }) => {
        if (!active) return
        setUser(user)
        setProfile(profile)
      })
      .catch((e) => {
        if (active) setError(e.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  async function regeneratePseudo() {
    if (!user) return null
    const { data, error } = await supabase
      .from('profiles')
      .update({ pseudo: generatePseudo() })
      .eq('id', user.id)
      .select('id, pseudo')
      .single()
    if (error) return error.message
    setProfile(data)
    return null
  }

  return { user, profile, loading, error, regeneratePseudo }
}