import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { generatePseudo } from '../lib/pseudo'

// Une seule initialisation pour toute l'application
// (évite de créer deux comptes anonymes en mode développement)
let initPromise = null

function initUser() {
  if (!initPromise) {
    initPromise = (async () => {
      // 1. Session existante (anonyme ou sauvegardée) ou nouveau compte anonyme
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

    initPromise.catch(() => {
      initPromise = null
    })
  }
  return initPromise
}

// Traduit les erreurs Supabase les plus courantes en français
function friendly(message = '') {
  const m = message.toLowerCase()
  if (m.includes('already') && m.includes('registered'))
    return 'Cette adresse est déjà liée à un autre compte. Utilise plutôt « Se connecter ».'
  if (m.includes('signups not allowed') || m.includes('not found'))
    return "Aucun compte sauvegardé n'existe avec cette adresse."
  if (m.includes('rate limit') || m.includes('security purposes'))
    return 'Trop de demandes. Attends quelques minutes avant de réessayer.'
  if (m.includes('invalid') && m.includes('email')) return "Cette adresse e-mail n'est pas valide."
  return message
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

    // Met à jour l'utilisateur quand son compte change (ex. e-mail confirmé)
    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'USER_UPDATED' && session?.user && active) setUser(session.user)
    })

    return () => {
      active = false
      listener.subscription.unsubscribe()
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

  // Transforme le compte anonyme en compte permanent (même id, même pseudo, mêmes murmures)
  async function saveAccount(email) {
    const { data, error } = await supabase.auth.updateUser(
      { email },
      { emailRedirectTo: window.location.origin }
    )
    if (error) return friendly(error.message)
    if (data?.user) setUser(data.user)
    return null
  }

  // Connexion par lien magique sur un autre appareil (seulement pour un compte déjà sauvegardé)
  async function signInWithEmail(email) {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { shouldCreateUser: false, emailRedirectTo: window.location.origin },
    })
    if (error) return friendly(error.message)
    return null
  }

  async function signOut() {
    await supabase.auth.signOut()
    initPromise = null
    window.location.reload()
  }

  return {
    user,
    profile,
    loading,
    error,
    isAnonymous: user ? user.is_anonymous !== false : true,
    email: user?.email || null,
    pendingEmail: user?.new_email || null,
    regeneratePseudo,
    saveAccount,
    signInWithEmail,
    signOut,
  }
}