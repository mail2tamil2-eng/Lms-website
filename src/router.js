import { useEffect, useState } from 'react'

// A tiny History-API router: "/" home, "/explore" listing, "/courses/:slug" detail.
const read = () => ({ path: window.location.pathname, search: window.location.search, hash: window.location.hash })

export function navigate(to, { replace = false } = {}) {
  window.history[replace ? 'replaceState' : 'pushState'](null, '', to)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

export function useLocation() {
  const [loc, setLoc] = useState(read)
  useEffect(() => {
    const onPop = () => setLoc(read())
    window.addEventListener('popstate', onPop)

    // Handle same-site <a href> clicks without a full page load.
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = e.target.closest('a[href]')
      if (!a || a.target || a.hasAttribute('download')) return
      const url = new URL(a.href, window.location.href)
      if (url.origin !== window.location.origin) return
      if (url.pathname === window.location.pathname && url.search === window.location.search) return // hash only: let the browser scroll
      e.preventDefault()
      navigate(url.pathname + url.search + url.hash)
    }
    document.addEventListener('click', onClick)
    return () => { window.removeEventListener('popstate', onPop); document.removeEventListener('click', onClick) }
  }, [])
  return loc
}

export function match(path) {
  if (path === '/' || path === '') return { page: 'home' }
  if (path === '/login') return { page: 'login' }
  if (path === '/signup') return { page: 'signup' }
  if (path === '/explore' || path === '/courses' || path === '/courses/') return { page: 'explore' }
  const m = path.match(/^\/courses\/([^/]+)\/?$/)
  if (m) return { page: 'course', slug: decodeURIComponent(m[1]) }
  return { page: 'notfound' }
}
