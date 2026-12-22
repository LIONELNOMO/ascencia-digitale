import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { site } from '../content/site'

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = document.createElement(selector.startsWith('link') ? 'link' : 'meta')
    const [, key, name] = selector.match(/\[(\w+(?::\w+)?)="([^"]+)"\]/) ?? []
    if (key) el.setAttribute(key, name)
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

// Titre, description et URL canonique propres à chaque page (le site est une SPA).
export function usePageMeta(title, description) {
  const { pathname } = useLocation()

  useEffect(() => {
    const fullTitle = title ? `${title} · ${site.name}` : `${site.name} · ${site.slogan}`
    const url = `${site.url}${pathname === '/' ? '/' : pathname}`
    document.title = fullTitle
    setMeta('meta[name="description"]', 'content', description)
    setMeta('meta[property="og:title"]', 'content', fullTitle)
    setMeta('meta[property="og:description"]', 'content', description)
    setMeta('meta[property="og:url"]', 'content', url)
    setMeta('link[rel="canonical"]', 'href', url)
  }, [title, description, pathname])
}
