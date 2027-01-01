import { useEffect, useRef, useState } from 'react'
import { ArrowRight, BadgeCheck, Check, ChevronLeft, ChevronRight, Play, Plus, Star } from 'lucide-react'
import { activities, adultServices, articles, childServices, credentials, faqs, isSet, locations, marham, me, milestones, onlineCities, recognition, reviews, steps, videos, yearsOfExperience } from './content.js'
import { ContactButtons, Photo, Reveal, SocialLinks, Stock, waHref } from './ui.jsx'

const field = 'mt-1.5 w-full rounded-xl border border-line bg-mist px-4 text-base text-ink'

function Field({ label, name, ...props }) {
  return (
    <label className="block text-[15px] font-semibold">
      {label}
      <input name={name} required className={`${field} h-[54px]`} {...props} />
    </label>
  )
}

function BookingForm() {
  const [status, setStatus] = useState('')
  const [chat, setChat] = useState('')
  const submit = (e) => {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget))
    if (!me.whatsapp) {
      setStatus('Booking is not connected yet. Add a WhatsApp number in src/content.js.')
      return
    }
    const text = `Hello, I would like to book an appointment.\n\nName: ${d.name}\nPhone: ${d.phone}\nCity: ${d.city}\nSession: ${d.session}\nFor: ${d.patient}\n\n${d.message}`
    const url = waHref(text)
    setChat(url)
    setStatus('Your message is ready. Press Send in WhatsApp to finish your booking.')
    // If the browser blocks the new tab, open WhatsApp in this one instead.
    const tab = window.open(url, '_blank')
    if (tab) tab.opener = null
    else window.location.href = url
  }
  return (
    <form onSubmit={submit} className="bubble bg-white p-6 text-ink sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your Name" name="name" autoComplete="name" />
        <Field label="Phone Number" name="phone" type="tel" autoComplete="tel" />
        <Field label="City" name="city" autoComplete="address-level2" />
        <label className="block text-[15px] font-semibold">
          Where Would You Like to Be Seen?
          <select name="session" className={`${field} h-[54px]`}><option>Not Sure Yet</option>{locations.map((l) => <option key={l.name}>{l.name}</option>)}</select>
        </label>
        <label className="block text-[15px] font-semibold sm:col-span-2">
          Who Is the Session For?
          <select name="patient" className={`${field} h-[54px]`}><option>My Child</option><option>Myself</option><option>An Adult in My Family</option></select>
        </label>
        <label className="block text-[15px] font-semibold sm:col-span-2">
          What would you like help with?
          <textarea name="message" required rows={4} className={`${field} py-3`} />
        </label>
      </div>
      <button className="mt-6 w-full rounded-full bg-accent py-4 text-lg font-bold text-brand hover:bg-accent-hover">Send on WhatsApp</button>
      <p role="status" className="mt-4 font-semibold text-brand empty:hidden">{status}</p>
      {chat && <p className="mt-2">WhatsApp did not open? <a className="link text-brand! font-semibold" href={chat} target="_blank" rel="noopener">Open the chat</a> or call {me.phone}.</p>}
      <p className="mt-4 text-sm">WhatsApp opens with your details filled in. Nothing is stored on this website. <a className="link text-brand!" href="#/privacy">Privacy Policy</a></p>
    </form>
  )
}

const Section = ({ className = 'bg-white', children, ...p }) => (
  <section className={`py-16 md:py-28 ${className}`} {...p}><div className="wrap">{children}</div></section>
)

function Hero() {
  return (
    <section className="overflow-hidden bg-accent">
      <div className="wrap grid items-center gap-12 pt-10 pb-20 md:pt-16 md:pb-28 lg:grid-cols-[1.08fr_1fr]">
        <div>
          <h1 className="text-[clamp(46px,7.2vw,100px)] leading-[.95]! font-extrabold tracking-[-.035em]">Every Child Has Something to Say.</h1>
          <p className="mt-8 max-w-[34em] text-lg md:text-xl">{me.fullName} is a speech therapist in {me.city} with {yearsOfExperience} years of experience, trained in both speech therapy and clinical psychology. Help with talking, understanding and behaviour, for children and adults.</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href="#book" className="rounded-full bg-brand px-8 py-4 text-lg font-bold text-white hover:bg-brand-hover">Book a First Visit</a>
            <a href="#milestones" className="link text-lg font-semibold">Check Speech Milestones</a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[620px]">
          <Stock name="laugh" eager className="aspect-[1/1.02] w-full rounded-[150px_150px_150px_16px] object-[22%_center] max-sm:rounded-[90px_90px_90px_12px]" />
          <div aria-hidden="true" className="font-display font-bold text-brand">
            <span className="says top-[6%] right-0 bg-white text-xl [animation-delay:.3s] sm:text-2xl">Mm…</span>
            <span className="says top-[27%] -right-1 bg-blush text-2xl [animation-delay:.8s] sm:text-3xl lg:-right-5">Mama</span>
            <span className="says right-4 -bottom-6 bg-white text-3xl [animation-delay:1.3s] sm:text-5xl">Mama, look!</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Path({ photo, focus, quote, text, href, cta, className }) {
  return (
    <a href={href} className={`group grid sm:grid-cols-[1fr_1.1fr] md:grid-cols-1 xl:grid-cols-[1fr_1.15fr] ${className}`}>
      <Stock name={photo} className={`h-64 w-full sm:h-full md:h-72 xl:h-full ${focus}`} />
      <div className="flex flex-col items-start p-8 md:p-12 xl:py-20">
        <h2 className="text-[28px]! leading-[1.15]! md:text-[34px]!">{quote}</h2>
        <p className="mt-5 text-[17px]">{text}</p>
        <span className="mt-8 inline-flex items-center gap-2 text-lg font-bold text-brand underline decoration-2 underline-offset-[6px]">{cta}<ArrowRight size={20} className="transition-transform group-hover:translate-x-1" /></span>
      </div>
    </a>
  )
}

function Adults() {
  return (
    <Section id="adults" className="bg-accent">
      <div className="grid gap-x-16 gap-y-5 lg:grid-cols-2 lg:items-end">
        <h2>Speech Therapy for Adults</h2>
        <p className="text-lg">Speech can change at any age, and some difficulties never fully went away. Come for yourself, or with someone you care for.</p>
      </div>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {adultServices.map((s) => (
          <li key={s.slug}>
            <a href={`#/services/${s.slug}`} className="bubble group flex h-full flex-col bg-white p-8">
              <h3 className="text-2xl font-bold group-hover:underline">{s.title}</h3>
              <p className="mt-3 mb-6 text-[17px]">{s.short}</p>
              <ArrowRight className="mt-auto text-brand transition-transform group-hover:translate-x-1.5" size={26} />
            </a>
          </li>
        ))}
      </ul>
      <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-5">
        <a href="#book" className="rounded-full bg-brand px-8 py-4 text-lg font-bold text-white hover:bg-brand-hover">Book an Adult Consultation</a>
        <p className="max-w-[36em] font-semibold text-brand">Sudden trouble speaking can be a sign of a stroke. Go to the nearest hospital straight away.</p>
      </div>
    </Section>
  )
}

function Locations() {
  // Choose this place in the booking form, which the link then opens.
  const choose = (name) => { document.querySelector('#book [name=session]').value = name }
  return (
    <Section id="locations" className="on-dark bg-brand">
      <h2>Where to See Me</h2>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {locations.map((l) => (
          <li key={l.name} className="bubble flex flex-col bg-white p-7 text-ink">
            <h3 className="text-2xl font-bold text-brand!">{l.name}</h3>
            <p className="mt-1.5">{l.area}</p>
            <dl className="mt-5 space-y-2">
              {l.times.map(([d, h]) => <div key={h}><dt className="font-bold">{d}</dt><dd>{h}</dd></div>)}
            </dl>
            <p className="mt-auto pt-6 font-display text-3xl font-extrabold text-brand">{l.fee}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href="#book" onClick={() => choose(l.name)} aria-label={`Book: ${l.name}`} className="rounded-full bg-accent px-6 py-2.5 font-bold text-brand hover:bg-accent-hover">Book</a>
              {!l.online && <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${l.name}, ${l.area}`)}`} target="_blank" rel="noopener" aria-label={`Map: ${l.name}`} className="link font-semibold text-brand!">Open Map</a>}
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-[17px]">Timings and fees can change, so please confirm by phone or WhatsApp before you travel.</p>
    </Section>
  )
}

function Milestones() {
  const [i, setI] = useState(2)
  const tabs = useRef([])
  const m = milestones[i]
  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (!step) return
    e.preventDefault()
    const next = (i + step + milestones.length) % milestones.length
    setI(next)
    tabs.current[next].focus()
  }
  return (
    <Section id="milestones" className="on-dark bg-brand">
      <h2 className="max-w-[16em]">What Are Most Children Saying at This Age?</h2>
      <div role="tablist" aria-label="Child's age" onKeyDown={onKeyDown} className="mt-10 flex flex-wrap gap-2.5">
        {milestones.map((x, n) => (
          <button key={x.age} ref={(el) => { tabs.current[n] = el }} role="tab" id={`age-${n}`} aria-selected={n === i} aria-controls="milestone" tabIndex={n === i ? 0 : -1} onClick={() => setI(n)}
            className={`rounded-full px-5 py-2.5 text-[17px] font-bold ${n === i ? 'bg-accent text-brand' : 'bg-white/10 hover:bg-white/20'}`}>{x.age}</button>
        ))}
      </div>
      <div role="tabpanel" id="milestone" aria-labelledby={`age-${i}`} className="mt-10 grid items-center gap-10 lg:min-h-[290px] lg:grid-cols-2 lg:gap-16">
        <p key={i} className="says-big bg-accent font-display font-extrabold text-brand">“{m.say}”</p>
        <ul className="divide-y divide-white/20">
          {m.items.map((x) => <li key={x} className="flex gap-4 py-5 text-lg md:text-xl"><Check className="mt-1 shrink-0 text-accent" strokeWidth={3} />{x}</li>)}
        </ul>
      </div>
      <p className="mt-10 max-w-[46em] text-[17px]">Count words in every language your child hears. Missing a milestone is not a diagnosis, but it is a good reason to ask. So is losing words your child used to say. <a className="link font-semibold" href="#book">Ask about your child</a></p>
      <p className="mt-4 text-sm text-white/80">Milestones adapted from the CDC's “Learn the Signs. Act Early.” programme.</p>
    </Section>
  )
}

// Widths follow each photo's shape, so photos in a row end up the same height.
const shapes = { tall: ['aspect-[4/5]', 'md:flex-[0.8]'], wide: ['aspect-[3/2]', 'md:flex-[1.5]'], poster: ['aspect-[9/5]', 'md:flex-[1.8]'] }

function PhotoRow({ photos }) {
  return (
    <div className="mt-8 flex flex-col gap-6 md:flex-row">
      {photos.map((p) => (
        <figure key={p.file} className={`min-w-0 ${shapes[p.shape][1]}`}>
          <Photo src={`activities/${p.file}`} alt={p.alt} lazy className={`bubble w-full object-top ${shapes[p.shape][0]}`} />
          <figcaption className="mt-3 text-[15px]">{p.caption}</figcaption>
        </figure>
      ))}
    </div>
  )
}

function Activities() {
  return (
    <Section id="activities" className="bg-mist">
      <h2>Beyond the Clinic</h2>
      {activities.map((a) => (
        <article key={a.title} className="mt-12 md:mt-20">
          {a.short ? (
            <div className="grid items-center gap-8 md:grid-cols-[minmax(0,.42fr)_1fr] lg:gap-14">
              <Video {...a.short} className="mx-auto aspect-[9/16] max-w-[380px]" />
              <div>
                <h3 className="text-[28px] font-bold md:text-[34px]">{a.title}</h3>
                <p className="mt-4 text-[17px]">{a.text}</p>
                <PhotoRow photos={a.photos} />
              </div>
            </div>
          ) : (
            <>
              <div className="grid gap-x-16 gap-y-4 lg:grid-cols-2">
                <h3 className="text-[28px] font-bold md:text-[34px]">{a.title}</h3>
                <p className="text-[17px]">{a.text}</p>
              </div>
              <PhotoRow photos={a.photos} />
            </>
          )}
        </article>
      ))}
      <figure className="mt-16 border-t border-line pt-12">
        <blockquote className="max-w-[30em] font-display text-2xl leading-snug font-bold text-brand md:text-[32px]">“{recognition.text}”</blockquote>
        <figcaption className="mt-5"><b className="text-brand">{recognition.source}</b><span className="block text-[15px]">{recognition.note}</span></figcaption>
      </figure>
    </Section>
  )
}

const avatarColors = ['#0b4745', '#b4456a', '#1f5f9e', '#8a4b0f', '#5b3f8c', '#2f6b3a']

const Satisfied = ({ className = '' }) => (
  <span className={`inline-flex items-center gap-1.5 font-bold text-whatsapp ${className}`}><BadgeCheck size={20} aria-hidden="true" />Satisfied</span>
)

function ReviewCard({ review: r, color }) {
  const [open, setOpen] = useState(false)
  const long = r.text.length > 150
  return (
    <li className="bubble flex w-[86%] shrink-0 snap-start flex-col bg-white p-6 sm:w-[calc(50%-10px)] xl:w-[calc(33.333%-14px)]">
      <div className="flex items-center gap-3.5">
        <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-full text-xl font-bold text-white" style={{ background: color }}>{r.name[0]}</span>
        <div className="min-w-0"><b className="block text-[17px] leading-snug text-brand">{r.name}</b>{r.date && <span className="text-[15px]">{r.date}</span>}</div>
      </div>
      <Satisfied className="mt-4" />
      <p className={`mt-3 ${long && !open ? 'line-clamp-4' : ''}`}>{r.text}</p>
      {long && <button onClick={() => setOpen(!open)} aria-expanded={open} className="link mt-3 self-start font-semibold">{open ? 'Read less' : 'Read more'}</button>}
    </li>
  )
}

function Stars({ rating }) {
  const row = (className) => <span className={`flex w-max gap-1 ${className}`}>{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={28} fill="currentColor" strokeWidth={0} />)}</span>
  return (
    <div role="img" aria-label={`${rating} out of 5 stars`} className="relative mx-auto mt-3 w-max">
      {row('text-brand/20')}
      <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${(rating / 5) * 100}%` }}>{row('text-[#d97706]')}</span>
    </div>
  )
}

function Reviews() {
  const track = useRef(null)
  const [view, setView] = useState({ left: 0, width: 1 }) // share of the track in view
  const measure = () => {
    const el = track.current
    if (el) setView({ left: el.scrollLeft / el.scrollWidth, width: el.clientWidth / el.scrollWidth })
  }
  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])
  const written = reviews.filter((r) => r.text)
  const ratings = reviews.filter((r) => !r.text)
  if (!written.length) return null
  const slide = (dir) => track.current.scrollBy({ left: dir * (track.current.clientWidth + 20) })
  const arrow = 'absolute top-1/2 z-10 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white text-brand shadow-lg hover:bg-tint sm:flex'
  return (
    <Section id="reviews" className="bg-blush">
      <h2>What Clients Say</h2>
      <div className="mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-10">
        <div className="text-center">
          <p className="font-display text-[56px] leading-none font-extrabold text-brand">{marham.rating}</p>
          <Stars rating={marham.rating} />
          <p className="mt-3 text-[17px]">Based on <b>{marham.count} reviews</b> on Marham</p>
          <p className="text-sm">As of {marham.checked}</p>
          <a href={marham.url} target="_blank" rel="noopener" className="link mt-3 inline-block font-semibold">See All on Marham</a>
        </div>
        <div className="relative">
          {view.left > 0.01 && <button onClick={() => slide(-1)} aria-label="Previous reviews" className={`${arrow} -left-4 lg:-left-7`}><ChevronLeft /></button>}
          <ul ref={track} onScroll={measure} tabIndex={0} aria-label="Client reviews" className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth [scrollbar-width:none] motion-reduce:scroll-auto">
            {written.map((r, i) => <ReviewCard key={i} review={r} color={avatarColors[i % avatarColors.length]} />)}
          </ul>
          {view.left + view.width < 0.99 && <button onClick={() => slide(1)} aria-label="More reviews" className={`${arrow} -right-4 min-[1360px]:-right-7`}><ChevronRight /></button>}
          <div aria-hidden="true" className="mx-auto mt-6 h-1 w-40 overflow-hidden rounded-full bg-brand/15">
            <div className="h-full rounded-full bg-brand" style={{ width: `${view.width * 100}%`, marginLeft: `${view.left * 100}%` }} />
          </div>
        </div>
      </div>
      {ratings.length > 0 && (
        <p className="mt-12 border-t border-brand/20 pt-6">
          <b className="text-brand">{ratings.length} more “Satisfied” ratings without a comment:</b> {[...new Set(ratings.map((r) => r.name))].join(', ')}.
        </p>
      )}
    </Section>
  )
}

function Video({ id, title, poster, className = 'aspect-video' }) {
  const [on, setOn] = useState(false)
  const box = `bubble relative w-full overflow-hidden bg-brand ${className}`
  if (on) return <iframe className={box} src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
  const still = 'absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]'
  return (
    <button className={`group block ${box}`} onClick={() => setOn(true)} aria-label={`Play video: ${title}`}>
      {poster ? <Photo src={`activities/${poster}`} alt="" lazy className={still} /> : <img src={`https://img.youtube.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" className={still} />}
      <span className="absolute top-1/2 left-1/2 flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-brand shadow-lg group-hover:bg-accent-hover"><Play size={34} fill="currentColor" className="ml-1" /></span>
    </button>
  )
}

export default function Home() {
  const realVideos = videos.filter((v) => isSet(v.id))
  const [lead, ...rest] = articles
  return (
    <>
      <Hero />

      <section aria-label="Where to start" className="grid md:grid-cols-2">
        <Path photo="father" focus="object-[82%_center]" className="bg-tint" href="#/services/speech-delay" quote="“My child isn’t talking the way I expected.”" text="Late to talk, hard to understand, or getting stuck on words. Find out what is happening and what helps." cta="Speech and Language" />
        <Path photo="kitchen" focus="object-[24%_center]" className="bg-blush" href="#/services/behavioural-therapy" quote="“I don’t know what is behind this behaviour.”" text="Meltdowns, routines and big reactions usually have a reason. We look for it together, then teach an easier way." cta="Behavioural Therapy" />
      </section>

      <a href="#adults" className="group flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-brand px-4 py-6 text-center text-lg text-white hover:bg-brand-hover md:text-xl">
        Looking for yourself or an adult in your family?
        <span className="inline-flex items-center gap-2 font-bold underline decoration-2 underline-offset-[6px]">Adult Consultation<ArrowRight size={20} className="transition-transform group-hover:translate-x-1" /></span>
      </a>

      <Section id="about">
        <div className={`grid gap-12 lg:gap-20 ${me.aboutPhoto ? 'items-start lg:grid-cols-[.9fr_1fr]' : 'lg:grid-cols-[1.1fr_1fr]'}`}>
          {me.aboutPhoto && <Photo src={me.aboutPhoto} alt={`Portrait of ${me.name}`} className="bubble aspect-[4/5] w-full lg:sticky lg:top-28" />}
          <div>
            <h2>Meet {me.name}</h2>
            <div className="mt-7 max-w-[36em] space-y-5 text-lg">
              <p>I am an assistant professor and speech therapist in {me.city}{isSet(yearsOfExperience) && `, with ${yearsOfExperience} years of experience`}. I hold two master's degrees, one in speech and language therapy and one in clinical psychology.</p>
              <p>That combination matters. A child who cannot ask for help may scream instead. An adult who cannot find a word may stop joining in. I look at communication and behaviour together, so you get one plan instead of two sets of advice.</p>
              <p>Parents are part of every plan. You will know what to practise at home, and why it helps.</p>
            </div>
            <ContactButtons className="mt-9" />
            <SocialLinks className="mt-6 text-[17px]" />
            {me.aboutPhoto && <Credentials className="mt-10" />}
          </div>
          {!me.aboutPhoto && <Credentials />}
        </div>
      </Section>

      <Activities />

      <Reviews />

      <Milestones />

      <Section id="services" className="bg-mist">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2>How I Can Help Children</h2>
            <p className="mt-5 text-lg">Each page lists the signs to look for and what therapy involves.</p>
          </div>
          <ul className="border-t border-line">
            {childServices.map((s) => (
              <li key={s.slug} className="border-b border-line">
                <a href={`#/services/${s.slug}`} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1.5 py-6 md:px-3">
                  <h3 className="text-2xl font-bold group-hover:underline md:text-[28px]">{s.title}</h3>
                  <ArrowRight className="row-span-2 text-brand transition-transform group-hover:translate-x-1.5" size={28} />
                  <p className="text-[17px]">{s.short}</p>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Adults />

      <Section>
        <h2 className="max-w-[14em]">Your First Visit Is a Conversation, Not a Test</h2>
        <ol className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t}><span aria-hidden="true" className="bubble flex h-16 w-[72px] items-center justify-center bg-accent font-display text-3xl font-extrabold text-brand">{i + 1}</span><h3 className="mt-6 text-2xl font-bold">{t}</h3><p className="mt-3 text-[17px]">{d}</p></li>
          ))}
        </ol>
      </Section>

      <section className="grid bg-tint lg:grid-cols-2">
        <Stock name="tablet" className="h-80 w-full md:h-[460px] lg:h-full" />
        <div className="px-4 py-16 md:px-12 md:py-24 lg:max-w-[660px] lg:px-20">
          <h2>In {me.city}, or From Your Sofa</h2>
          <h3 className="mt-9 text-2xl font-bold">In Clinic</h3>
          <p className="mt-2 text-[17px]">Face to face at three places in {me.city}. Best for very young children, hands-on play, and anyone who finds screens difficult.</p>
          <h3 className="mt-7 text-2xl font-bold">Online</h3>
          <p className="mt-2 text-[17px]">By video from home. Best for parent coaching, older children, adults and families abroad. Available in {onlineCities.slice(0, -1).join(', ')}, {onlineCities.at(-1)} and anywhere else with a good connection.</p>
        </div>
      </section>

      <Locations />

      {realVideos.length > 0 && (
        <Section><h2>Watch and Learn</h2><div className="mt-10 grid gap-8 md:grid-cols-2">{realVideos.map((v) => <Video key={v.id} {...v} />)}</div></Section>
      )}

      <Section id="blog">
        <h2>Short Reads for Parents</h2>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <Reveal>
            <a href={`#/blog/${lead.slug}`} className="group block">
              <Stock name={lead.photo} className="bubble aspect-[4/3] w-full" />
              <h3 className="mt-6 text-3xl font-bold group-hover:underline md:text-[40px]">{lead.title}</h3>
              <p className="mt-3 text-[17px]">{lead.body[0][1]}</p>
            </a>
          </Reveal>
          <ul className="space-y-6">
            {rest.map((a) => (
              <li key={a.slug}><a href={`#/blog/${a.slug}`} className="group flex items-center gap-5"><Stock name={a.photo} className="aspect-square w-[104px] shrink-0 rounded-[22px_22px_22px_4px]" /><h3 className="text-xl font-bold group-hover:underline md:text-[22px]">{a.title}</h3></a></li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="faq" className="bg-mist">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <h2>Common Questions</h2>
          <div className="border-t border-line">
            {faqs.map(([q, a]) => (
              <details key={q} className="group border-b border-line">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-bold text-brand">{q}<Plus className="shrink-0 transition-transform group-open:rotate-45" /></summary>
                <p className="max-w-[42em] pb-6 text-[17px]">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <section id="book" className="on-dark scroll-mt-[72px]! bg-brand py-16 md:py-28 lg:scroll-mt-[85px]!">
        <div className="wrap grid items-center gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <div>
            <h2 className="text-[40px]! leading-[1.02]! md:text-[64px]!">Tell Me What You’ve Noticed.</h2>
            <p className="mt-6 max-w-[30em] text-lg">You do not need a diagnosis, a referral or the right words. Write a few lines, or call if that is easier.</p>
            <ContactButtons className="mt-8" />
            <p className="mt-6 text-[17px]">You can also <a className="link font-semibold" href={marham.url} target="_blank" rel="noopener">book through Marham</a>.</p>
          </div>
          <BookingForm />
        </div>
      </section>
    </>
  )
}

function Credentials({ className = '' }) {
  return (
    <dl className={`divide-y divide-line border-y border-line ${className}`}>
      {credentials.map(([t, d]) => <div key={t} className="py-5"><dt className="font-display text-xl font-bold text-brand">{t}</dt>{[d].flat().map((line) => <dd key={line} className="mt-1">{line}</dd>)}</div>)}
    </dl>
  )
}

export function ReadyBar() {
  return (
    <div className="bubble grid items-center gap-6 bg-accent p-7 md:grid-cols-2 md:p-12">
      <h2>Not Sure Where to Start? Just Ask.</h2>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 md:justify-end"><a href="#book" className="rounded-full bg-brand px-8 py-4 text-lg font-bold text-white hover:bg-brand-hover">Book a First Visit</a><a href={waHref()} className="link text-lg font-semibold">WhatsApp</a></div>
    </div>
  )
}
