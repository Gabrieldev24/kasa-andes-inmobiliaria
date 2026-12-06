import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Devuelve el scroll al inicio cada vez que cambia la ruta o sus query params.
 */
export default function ScrollToTop() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, search])

  return null
}
