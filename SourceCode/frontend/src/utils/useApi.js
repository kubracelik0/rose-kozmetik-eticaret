import { useCallback, useEffect, useState } from 'react'
import api from '../api/axios'
import { apiError } from './format'

// Basit veri çekme kancası: { data, loading, error, reload, setData }
export default function useApi(url, { skip = false } = {}) {
  const [state, setState] = useState({ data: null, loading: !skip, error: null })
  const [version, setVersion] = useState(0)

  useEffect(() => {
    if (skip || !url) return
    let cancelled = false
    setState((s) => ({ ...s, loading: true, error: null }))
    api.get(url)
      .then(({ data }) => !cancelled && setState({ data, loading: false, error: null }))
      .catch((err) => !cancelled && setState({ data: null, loading: false, error: apiError(err) }))
    return () => {
      cancelled = true
    }
  }, [url, skip, version])

  const reload = useCallback(() => setVersion((v) => v + 1), [])
  const setData = useCallback((updater) => {
    setState((s) => ({ ...s, data: typeof updater === 'function' ? updater(s.data) : updater }))
  }, [])

  // skip false olduğu ilk render'da efekt henüz çalışmadıysa da "yükleniyor" say
  const loading = state.loading || (!skip && !!url && state.data === null && !state.error)
  return { ...state, loading, reload, setData }
}
