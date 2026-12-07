import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export function usePosts(user) {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const refresh = useCallback(async () => {
    const { data, error } = await supabase
      .from('posts')
      // « profiles!posts_user_id_fkey » = le profil de l'AUTEUR du murmure
      .select('id, text, mood, comments_closed, created_at, user_id, profiles!posts_user_id_fkey(pseudo)')
      .order('created_at', { ascending: false })
      .limit(100)

    if (error) {
      setError(error.message)
    } else {
      setPosts(data)
      setError(null)
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    if (!user) return

    refresh()

    const channel = supabase
      .channel('posts-feed')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'posts' }, () => refresh())
      .subscribe()

    return () => {
      supabase.removeChannel(channel)
    }
  }, [user, refresh])

  async function createPost({ text, mood }) {
    const { error } = await supabase.from('posts').insert({ text, mood })
    if (error) return "Ton murmure n'a pas pu être publié : " + error.message
    await refresh()
    return null
  }

  async function deletePost(id) {
    const { error } = await supabase.from('posts').delete().eq('id', id)
    if (error) return error.message
    await refresh()
    return null
  }

  async function setCommentsClosed(id, closed) {
    const { error } = await supabase.from('posts').update({ comments_closed: closed }).eq('id', id)
    if (error) return error.message
    await refresh()
    return null
  }

  return { posts, loading, error, refresh, createPost, deletePost, setCommentsClosed }
}