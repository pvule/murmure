import { useCallback, useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabase'

export function useReactions(user) {
  const [rows, setRows] = useState([])

  const refresh = useCallback(async () => {
    const { data, error } = await supabase.from('reactions').select('post_id, user_id, type')
    if (!error) setRows(data)
  }, [])

  useEffect(() => {
    if (user) refresh()
  }, [user, refresh])

  // mine : { post_id: type } (mes réactions)
  // received : { post_id: { comprends: 2, courage: 1 } } (réactions des autres sur mes murmures)
  const { mine, received } = useMemo(() => {
    const mine = {}
    const received = {}
    if (!user) return { mine, received }
    for (const r of rows) {
      if (r.user_id === user.id) {
        mine[r.post_id] = r.type
      } else {
        if (!received[r.post_id]) received[r.post_id] = {}
        received[r.post_id][r.type] = (received[r.post_id][r.type] || 0) + 1
      }
    }
    return { mine, received }
  }, [rows, user])

  async function toggleReaction(postId, type) {
    if (!user) return 'Pas connecté'
    let error
    if (mine[postId] === type) {
      // Même réaction : on la retire
      ;({ error } = await supabase
        .from('reactions')
        .delete()
        .eq('post_id', postId)
        .eq('user_id', user.id))
    } else {
      // Nouvelle réaction, ou changement de réaction
      ;({ error } = await supabase
        .from('reactions')
        .upsert({ post_id: postId, user_id: user.id, type }, { onConflict: 'post_id,user_id' }))
    }
    if (error) return error.message
    await refresh()
    return null
  }

  return { mine, received, toggleReaction, refresh }
}