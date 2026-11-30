import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export function useReports(user) {
  const [reported, setReported] = useState(new Set())

  const refresh = useCallback(async () => {
    const { data, error } = await supabase.from('reports').select('post_id')
    if (!error) setReported(new Set(data.map((r) => r.post_id)))
  }, [])

  useEffect(() => {
    if (user) refresh()
  }, [user, refresh])

  async function report(postId) {
    const { error } = await supabase.from('reports').insert({ post_id: postId })
    // 23505 = déjà signalé : ce n'est pas une vraie erreur
    if (error && error.code !== '23505') return error.message
    await refresh()
    return null
  }

  return { reported, report }
}