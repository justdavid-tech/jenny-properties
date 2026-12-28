import {Link} from 'react-router-dom'
import {company as c} from '../data/company'
import {FaInstagram,FaFacebookF,FaTiktok} from 'react-icons/fa6'
import {services} from '../data/services'
export default function Footer(){return <footer className="rounded-t-[2.5rem] bg-navy text-ivory/85">
<div className="wrap flex flex-wrap items-center justify-between gap-5 border-b border-white/15 py-12"><p className="max-w-lg font-serif text-3xl text-ivory">Let’s find a property that fits your goal.</p><Link className="btn" to="/contact">Speak with an advisor</Link></div>
<div className="wrap grid gap-10 py-12 md:grid-cols-4"><div><p className="font-serif text-2xl text-gold">{c.name}</p><p className="my-3">Helping investors secure verified property.</p><p className="text-sm">{c.licence}</p><div className="mt-5 flex gap-3">{[[FaInstagram,c.instagram,'Instagram'],[FaFacebookF,c.facebook,'Facebook'],[FaTiktok,c.tiktok,'TikTok']].map(([I,href,l])=><a key={l} href={href} target="_blank" rel="noreferrer" aria-label={l} className="grid size-11 place-items-center rounded-full border border-white/25 hover:bg-gold hover:text-navy"><I/></a>)}</div></div>
{[['Company',[['About','/about'],['Properties','/properties'],['Insights','/insights'],['Contact','/contact']]],['Services',services.map(s=>[s.title,'/services/'+s.id])]].map(([t,a])=><div key={t}><p className="mb-3 font-bold text-gold">{t}</p><ul className="grid gap-2">{a.map(([l,to])=><li key={to}><Link to={to} className="hover:text-gold">{l}</Link></li>)}</ul></div>)}
<div><p className="mb-3 font-bold text-gold">Talk to us</p><p className="grid gap-2"><a href={'tel:'+c.phone}>{c.phone}</a><a href={c.whatsapp}>WhatsApp</a></p></div></div>
<div className="wrap flex flex-wrap gap-4 border-t border-white/15 py-6 pr-24 text-sm"><span>© {new Date().getFullYear()} {c.name}</span><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms of Service</Link></div></footer>}
