import { useCallback, useEffect, useMemo, useState } from 'react'
import { supabase } from '../lib/supabase'

export function useComments(user, postIds) {
  const [comments, setComments] = useState([])
  const idsKey = postIds.join(',')

  const refresh = useCallback(async () => {
    const ids = idsKey.split(',').filter(Boolean)
    if (!ids.length) {
      setComments([])
      return
    }
    const { data, error } = await supabase
      .from('comments')
      // « profiles!comments_user_id_fkey » = le profil de l'AUTEUR du commentaire
      .select('id, post_id, user_id, text, created_at, profiles!comments_user_id_fkey(pseudo)')
      .in('post_id', ids)
      .order('created_at', { ascending: true })

    if (!error) setComments(data)
  }, [idsKey])

  useEffect(() => {
    if (!user) return

    refresh()

    const channel = supabase
      .channel('comments-feed')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'comments' }, () => refresh())
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [user, refresh])

  // Regroupe les commentaires par murmure : { post_id: [commentaires] }
  const byPost = useMemo(() => {
    const map = {}
    for (const c of comments) {
      if (!map[c.post_id]) map[c.post_id] = []
      map[c.post_id].push(c)
    }
    return map
  }, [comments])

  async function addComment(postId, text) {
    const { error } = await supabase.from('comments').insert({ post_id: postId, text })
    if (error) return "Ton commentaire n'a pas pu être envoyé : " + error.message
    await refresh()
    return null
  }

  async function deleteComment(id) {
    const { error } = await supabase.from('comments').delete().eq('id', id)
    if (error) return error.message
    await refresh()
    return null
  }

  return { byPost, addComment, deleteComment }
}