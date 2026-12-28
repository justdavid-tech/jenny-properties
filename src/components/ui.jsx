import {useEffect} from 'react'
import {MessageCircle} from 'lucide-react'
import {company} from '../data/company'
export function usePage(title,description){useEffect(()=>{const t=`${title} | BHOS Properties`;document.title=t
for(const [s,v] of [['meta[name="description"]',description],['meta[property="og:description"]',description],['meta[property="og:title"]',t]])document.querySelector(s)?.setAttribute('content',v||t)
for(const s of ['meta[name="twitter:title"]','meta[name="twitter:description"]'])document.querySelector(s)?.setAttribute('content',s.includes('title')?t:description||t)
let link=document.querySelector('link[rel="canonical"]');if(!link){link=Object.assign(document.createElement('link'),{rel:'canonical'});document.head.append(link)}link.href=location.origin+location.pathname},[title,description])}
export const SectionHeading=({title,text,as:H='h2'})=><header className="mb-10 max-w-2xl"><H>{title}</H>{text&&<p className="mt-3">{text}</p>}</header>
export const WhatsAppButton=({children='Speak with an advisor',className='btn'})=><a className={className} href={company.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={18}/>{children}</a>
export const Img=({alt,className,eager,...p})=><img alt={alt} loading={eager?'eager':'lazy'} className={`bg-navy/20 object-cover ${className}`} {...p}/>
