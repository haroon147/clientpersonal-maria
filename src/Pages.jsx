import { ArrowLeft, Check } from 'lucide-react'
import { ReadyBar } from './Home.jsx'
import { Stock } from './ui.jsx'

function Shell({ title, intro, children, back, photo }) {
  return (
    <>
      <div className="on-dark bg-brand py-12 md:py-20">
        <div className={`wrap ${photo ? 'grid items-center gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16' : ''}`}>
          <div>
          {back && <a href={back[1]} className="link mb-6 inline-flex items-center gap-2"><ArrowLeft size={18} />{back[0]}</a>}
          <h1 className="max-w-4xl text-[34px] leading-[1.02]! font-extrabold tracking-[-.03em] md:text-[68px]">{title}</h1>
          {intro && <p className="mt-6 max-w-3xl text-lg">{intro}</p>}
          </div>
          {photo && <Stock name={photo} eager className="bubble aspect-[4/3] w-full" />}
        </div>
      </div>
      <div className="wrap py-14 md:py-20">{children}<div className="mt-16"><ReadyBar /></div></div>
    </>
  )
}

export function ServicePage({ service: s }) {
  const list = (items) => <ul className="mt-5 space-y-3">{items.map((x) => <li key={x} className="flex gap-3"><Check className="mt-0.5 shrink-0 text-brand" size={20} strokeWidth={3} />{x}</li>)}</ul>
  return (
    <Shell title={s.title} intro={s.intro} photo={s.photo} back={['All Services', '#services']}>
      <div className="grid gap-6 md:grid-cols-2">
        <section className="bubble bg-tint p-8"><h2 className="text-2xl!">Signs to Look For</h2>{list(s.signs)}</section>
        <section className="card p-8!"><h2 className="text-2xl!">How Therapy Helps</h2>{list(s.help)}</section>
      </div>
      {s.note && <p className="mt-8 rounded-2xl bg-accent/25 p-6 font-semibold text-brand">{s.note}</p>}
    </Shell>
  )
}

export function TextPage({ page, back }) {
  return (
    <Shell title={page.title} photo={page.photo} back={back}>
      <article className="max-w-3xl space-y-8 text-lg">
        {page.body.map(([h, p]) => <section key={p}>{h && <h2 className="mb-3 text-2xl!">{h}</h2>}<p>{p}</p></section>)}
      </article>
    </Shell>
  )
}

export function NotFound() {
  return <Shell title="Page Not Found" intro="This page does not exist. Use the menu, or go back to the home page." back={['Home', '#/']} />
}
