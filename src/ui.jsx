import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Phone } from 'lucide-react'
import { me } from './content.js'

const base = import.meta.env.BASE_URL

export const telHref = me.phone ? `tel:${me.phone.replace(/[^\d+]/g, '')}` : '#book'
export const waHref = (text) =>
  me.whatsapp ? `https://wa.me/${me.whatsapp.replace(/\D/g, '')}${text ? `?text=${encodeURIComponent(text)}` : ''}` : '#book'
export const clinic = me.clinic || `my clinic in ${me.city}`
export const phoneLabel = me.phone || '[Phone number]'

export function Reveal({ as: Tag = 'div', className = '', ...props }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect() }
    }, { rootMargin: '0px 0px -60px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return <Tag ref={ref} className={`reveal ${shown ? 'shown' : ''} ${className}`} {...props} />
}

const pill = 'inline-flex items-center justify-center gap-2.5 rounded-full px-[18px] py-2 text-[17px] font-bold text-brand transition-colors'

export function ContactButtons({ className = '' }) {
  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      <a href={telHref} className={`${pill} bg-accent hover:bg-accent-hover`}><Phone size={18} fill="currentColor" strokeWidth={0} />{phoneLabel}</a>
      <a href={waHref()} className={`${pill} bg-white ring-1 ring-line ring-inset hover:bg-tint`}><MessageCircle size={18} className="text-whatsapp" />WhatsApp</a>
    </div>
  )
}

const social = [['YouTube', me.youtube], ['Instagram', me.instagram], ['TikTok', me.tiktok], ['Facebook', me.facebook]].filter(([, url]) => url)

export const SocialLinks = ({ className = '' }) => social.length > 0 && (
  <p className={`flex flex-wrap gap-x-5 gap-y-2 ${className}`}>
    <span>Follow Maria:</span>
    {social.map(([label, url]) => <a key={label} href={url} target="_blank" rel="noopener" className="link font-semibold">{label}</a>)}
  </p>
)

export const Photo = ({ src, alt, lazy, className = '' }) => <img src={base + src} alt={alt} loading={lazy ? 'lazy' : 'eager'} className={`object-cover ${className}`} />

// Public-domain (CC0) photos in /public/photos. The people shown are models.
const stockAlt = {
  laugh: 'A little boy laughing on a park bench with a book on his lap',
  father: 'A father and his young son reading together by torchlight',
  kitchen: 'A mother watching her young son as they cook together',
  tablet: 'A mother and daughter using a tablet together on a sofa',
  reading: 'A mother reading a picture book to her daughter',
  alphabet: 'An illustrated alphabet sheet and coloured pencils',
  car: 'A child playing with a toy car',
  bubbles: 'A child reaching for soap bubbles',
  drawing: 'A girl in a yellow top drawing at a table',
  toddler: 'A smiling toddler playing with her family',
}
export const Stock = ({ name, eager, className = '' }) => (
  <img src={`${base}photos/${name}.jpg`} alt={stockAlt[name]} loading={eager ? 'eager' : 'lazy'} className={`object-cover ${className}`} />
)

export function Logo({ light }) {
  const color = light ? 'text-white' : 'text-brand'
  return (
    <span className="flex items-center gap-2.5">
      <img src={base + me.logoPhoto} alt="" width="68" height="68" className={`size-[58px] rounded-[50%_50%_50%_6px] border-2 object-cover lg:size-[68px] ${light ? 'border-white' : 'border-accent'}`} />
      <span className="leading-none">
        <span className={`block font-display text-xl font-bold ${color}`}>{me.name}</span>
        <span className={`mt-1 block text-[12px] font-semibold ${color}`}>{me.title}</span>
      </span>
    </span>
  )
}
