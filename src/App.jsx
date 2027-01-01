import { useEffect, useSyncExternalStore } from 'react'
import { articles, me, pages, services } from './content.js'
import Home from './Home.jsx'
import Layout from './Layout.jsx'
import { NotFound, ServicePage, TextPage } from './Pages.jsx'

// "#/services/autism" is a page; "#book" is a section of the home page.
const subscribe = (cb) => {
  window.addEventListener('hashchange', cb)
  return () => window.removeEventListener('hashchange', cb)
}

function resolve(hash) {
  if (!hash.startsWith('#/') || hash === '#/') return [`${me.title} in ${me.city}`, <Home key="home" />]
  const [section, slug] = hash.slice(2).split('/')
  const service = section === 'services' && services.find((s) => s.slug === slug)
  if (service) return [service.title, <ServicePage service={service} />]
  const article = section === 'blog' && articles.find((a) => a.slug === slug)
  if (article) return [article.title, <TextPage page={article} back={['All articles', '#blog']} />]
  if (!slug && Object.hasOwn(pages, section)) return [pages[section].title, <TextPage page={pages[section]} back={['Home', '#/']} />]
  return ['Page not found', <NotFound />]
}

const scrollToHash = () => {
  const { hash } = window.location
  const target = hash && !hash.startsWith('#/') && document.getElementById(hash.slice(1))
  if (target) target.scrollIntoView()
  else window.scrollTo({ top: 0, behavior: 'instant' })
}

// Put the cursor in the form after "Book a visit", so the button always visibly
// responds. Skipped on touch screens, where it would pop up the keyboard.
const focusForm = (e) => {
  if (!e.target.closest?.('a[href="#book"]') || !window.matchMedia('(hover: hover)').matches) return
  setTimeout(() => document.querySelector('#book [name=name]')?.focus({ preventScroll: true }), 150)
}

export default function App() {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  const [title, view] = resolve(hash)
  useEffect(() => { document.title = `${title} | ${me.name}` }, [title])
  useEffect(scrollToHash, [hash])
  useEffect(() => {
    document.addEventListener('click', focusForm)
    return () => document.removeEventListener('click', focusForm)
  }, [])
  return <Layout>{view}</Layout>
}
