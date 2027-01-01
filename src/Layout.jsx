import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ChevronDown, Menu, MessageCircle, Phone, Search, X } from 'lucide-react'
import { adultServices, articles, childServices, hours, isSet, marham, me, services } from './content.js'
import { Logo, SocialLinks, phoneLabel, telHref, waHref } from './ui.jsx'

const nav = [
  ['Services', null],
  ['Milestones', '#milestones'],
  ['About', '#about'],
  ['Activities', '#activities'],
  ['Reviews', '#reviews'],
  ['Articles', '#blog'],
  ['Questions', '#faq'],
]

const serviceGroups = [['For Children', childServices], ['For Adults', adultServices]]

function ServicesMenu() {
  const [open, setOpen] = useState(false)
  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <button onClick={() => setOpen(true)} aria-expanded={open} className="flex items-center gap-1 py-3 hover:underline">
        Services <ChevronDown size={16} />
      </button>
      {open && (
        <div className="absolute top-full left-0 grid w-[600px] grid-cols-2 gap-2 rounded-2xl border border-line bg-white p-4 shadow-card">
          {serviceGroups.map(([title, list]) => (
            <div key={title}>
              <p className="px-3 pt-1 pb-2 font-bold">{title}</p>
              <ul>
                {list.map((s) => (
                  <li key={s.slug}><a href={`#/services/${s.slug}`} onClick={() => setOpen(false)} className="block rounded-[10px] px-3 py-2 text-[15px] hover:bg-tint">{s.title}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function Dialog({ open, onClose, label, className, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const d = ref.current
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])
  return (
    <dialog ref={ref} aria-label={label} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} className={`backdrop:bg-brand/50 ${className}`}>
      {open && children}
    </dialog>
  )
}

function SearchBox({ onClose }) {
  const [q, setQ] = useState('')
  const all = [
    ...services.map((s) => ({ href: `#/services/${s.slug}`, title: s.title, text: s.short, kind: 'Service' })),
    ...articles.map((a) => ({ href: `#/blog/${a.slug}`, title: a.title, text: a.body.flat().join(' '), kind: 'Article' })),
  ]
  const term = q.trim().toLowerCase()
  const hits = term ? all.filter((x) => `${x.title} ${x.text}`.toLowerCase().includes(term)) : []
  return (
    <div className="p-5">
      <div className="flex items-center gap-3">
        <input autoFocus type="search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search the site" placeholder="Search services and articles" className="h-12 w-full min-w-0 rounded-full border border-line bg-mist px-5" />
        <button onClick={onClose} aria-label="Close search" className="p-2 text-brand"><X /></button>
      </div>
      <div aria-live="polite">
        {term && !hits.length && <p className="px-2 pt-5">Nothing found for "{q}". Try a shorter word.</p>}
        <ul className="mt-3">
          {hits.map((h) => (
            <li key={h.href}>
              <a href={h.href} onClick={onClose} className="flex justify-between gap-4 rounded-xl px-3 py-2.5 hover:bg-tint">
                <span className="font-semibold text-brand">{h.title}</span><span className="text-sm">{h.kind}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Header() {
  const [menu, setMenu] = useState(false)
  const [search, setSearch] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="flex h-[72px] items-center justify-between px-4 lg:h-[85px]">
        <a href="#/" aria-label={`${me.name}, home`}><Logo /></a>
        <div className="flex items-center gap-4">
          <nav aria-label="Main" className="hidden items-center gap-[22px] text-[17px] text-brand xl:flex">
            {nav.map(([label, href]) => href
              ? <a key={label} href={href} className="py-3 hover:underline">{label}</a>
              : <ServicesMenu key={label} />)}
            <a href={telHref} className="ml-3 rounded-full border-2 border-line bg-tint px-[18px] py-2 text-[15px] font-bold hover:border-brand">{phoneLabel}</a>
          </nav>
          <a href="#book" className="hidden rounded-full bg-accent px-5 py-2.5 font-bold text-brand hover:bg-accent-hover sm:block">Book a Visit</a>
          <button onClick={() => setSearch(true)} aria-label="Search" className="p-2 text-brand"><Search size={20} strokeWidth={3} /></button>
          <button onClick={() => setMenu(true)} aria-label="Open menu" className="p-2 text-brand xl:hidden"><Menu size={26} /></button>
        </div>
      </div>

      <Dialog open={menu} onClose={() => setMenu(false)} label="Menu" className="m-0 ml-auto h-dvh max-h-none w-[min(340px,88vw)] max-w-none rounded-l-3xl bg-white p-6">
        <div className="flex justify-end"><button onClick={() => setMenu(false)} aria-label="Close menu" className="p-2 text-brand"><X /></button></div>
        <nav aria-label="Mobile" onClick={(e) => e.target.closest('a') && setMenu(false)} className="text-lg text-brand">
          {nav.map(([label, href]) => href
            ? <a key={label} href={href} className="block border-b border-tint py-3">{label}</a>
            : (
              <details key={label} className="group border-b border-tint py-3">
                <summary className="flex cursor-pointer list-none items-center justify-between">{label}<ChevronDown size={18} className="group-open:rotate-180" /></summary>
                <div className="pt-2">{serviceGroups.map(([title, list]) => (
                  <div key={title} className="pb-2">
                    <p className="px-3 pt-2 text-base font-bold">{title}</p>
                    {list.map((s) => <a key={s.slug} href={`#/services/${s.slug}`} className="block rounded-[10px] px-3 py-2 text-base hover:bg-tint">{s.title}</a>)}
                  </div>
                ))}</div>
              </details>
            ))}
          <a href="#book" className="mt-6 block rounded-full bg-accent py-3 text-center font-bold text-brand">Book a Visit</a>
        </nav>
      </Dialog>
      <Dialog open={search} onClose={() => setSearch(false)} label="Search" className="mx-auto mt-24 max-h-[70dvh] w-[min(640px,92vw)] rounded-3xl bg-white">
        <SearchBox onClose={() => setSearch(false)} />
      </Dialog>
    </header>
  )
}

const FootHead = (p) => <h3 className="mb-[18px] text-[13px] font-bold tracking-[.09em] uppercase" {...p} />

function Footer() {
  return (
    <footer className="on-dark bg-brand-hover text-[15px]">
      <div className="wrap grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <Logo light />
          <p className="mt-5">{me.fullName}<br />{me.title} in {me.city}</p>
          <p className="my-3.5">{me.clinic && <span className="block">{me.clinic}</span>}{me.address.filter(isSet).map((l) => <span key={l} className="block">{l}</span>)}</p>
          <a href={telHref} className="link block w-fit">{phoneLabel}</a>
          <a href={waHref()} className="link block w-fit">Message on WhatsApp</a>
        </div>
        <div>
          <FootHead>Sessions</FootHead>
          {hours.some(([, h]) => isSet(h) && h !== 'Closed') && <dl>{hours.filter(([, h]) => isSet(h)).map(([d, h]) => <div key={d} className="mb-3.5"><dt>{d}</dt><dd>{h}</dd></div>)}</dl>}
          <p>In clinic in {me.city}, and online across {me.country} and abroad.</p>
          <SocialLinks className="mt-6" />
        </div>
        {serviceGroups.map(([title, list]) => (
          <div key={title}>
            <FootHead>{title}</FootHead>
            <ul className="space-y-2.5">{list.map((s) => <li key={s.slug}><a className="hover:underline" href={`#/services/${s.slug}`}>{s.title}</a></li>)}</ul>
          </div>
        ))}
        <div>
          <FootHead>Find Your Way</FootHead>
          <ul className="space-y-2.5">
            {[['Book a Visit', '#book'], ['Speech Milestones', '#milestones'], ['About Maria', '#about'], ['Conferences and TV', '#activities'], ['Client Reviews', '#reviews'], ['Articles', '#blog'], ['Questions', '#faq']].map(([l, h]) => <li key={h}><a className="hover:underline" href={h}>{l}</a></li>)}
            <li><a className="hover:underline" href={marham.url} target="_blank" rel="noopener">Marham Profile</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-5 text-sm">
          <span>© {new Date().getFullYear()} {me.fullName}</span>
          <div className="flex flex-wrap gap-6 font-medium">
            <a className="hover:underline" href="#/privacy">Privacy Policy</a>
            <a className="hover:underline" href="#/disclaimer">Disclaimer</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function BackToTop() {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 900)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  if (!shown) return null
  return (
    <button onClick={() => window.scrollTo({ top: 0 })} aria-label="Back to top" className="fixed right-3 bottom-[76px] z-30 flex size-12 items-center justify-center rounded-full border-2 border-white bg-brand text-white shadow-lg hover:bg-brand-hover md:right-6 md:bottom-6">
      <ArrowUp size={22} strokeWidth={2.5} />
    </button>
  )
}

export default function Layout({ children }) {
  const fab = 'flex h-[50px] flex-1 items-center justify-center gap-2 rounded-full text-[15px] font-bold shadow-lg'
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
      <BackToTop />
      <div className="fixed inset-x-3 bottom-3 z-30 flex gap-3 md:hidden">
        <a href={telHref} className={`${fab} bg-accent text-brand`}><Phone size={18} />Call</a>
        <a href={waHref()} className={`${fab} bg-whatsapp text-white`}><MessageCircle size={18} />WhatsApp</a>
      </div>
    </>
  )
}
