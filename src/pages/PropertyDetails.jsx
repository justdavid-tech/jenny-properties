import {useState} from 'react'
import {useParams,Link} from 'react-router-dom'
import {Play,MapPin,Check,Phone,ArrowLeft} from 'lucide-react'
import {properties,money} from '../data/properties'
import {company} from '../data/company'
import {usePage,Img,WhatsAppButton} from '../components/ui'
import BookInspection from '../components/BookInspection'
import PaymentPlan from '../components/PaymentPlan'
import PropertyCard from '../components/PropertyCard'
import Modal from '../components/Modal'
import EnquiryWizard from '../components/EnquiryWizard'
import {NotFound} from '../App'
function Video({url,title}){const yt=url.match(/(?:youtu\.be\/|[?&]v=|shorts\/|embed\/)([\w-]{11})/),vm=url.match(/vimeo\.com\/(\d+)/)
const src=yt?`https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1`:vm?`https://player.vimeo.com/video/${vm[1]}?autoplay=1`:null
return src?<iframe src={src} title={title} allow="autoplay; fullscreen" className="aspect-video w-full rounded-2xl"/>:<video src={url} controls autoPlay playsInline className="max-h-[70vh] w-full rounded-2xl bg-black"/>}
function View({p}){const similar=properties.filter(x=>x.slug!==p.slug&&(x.location===p.location||x.categories.some(c=>p.categories.includes(c)))).slice(0,3)
usePage(p.title,p.summary);const [n,setN]=useState(0),[modal,setModal]=useState('')
return <div className="wrap py-8 pb-24"><Link to="/properties" className="inline-flex items-center gap-2 font-bold text-bronze"><ArrowLeft size={18}/>All properties</Link>
{p.status&&p.status!=='Available'&&<p className="mt-5 inline-block rounded-full bg-gold px-5 py-2 font-bold text-navy">{p.status}</p>}<header className="my-6 flex flex-wrap items-end justify-between gap-4"><div><h1>{p.title}</h1><p className="mt-2 flex items-center gap-2"><MapPin size={18} className="text-bronze"/>{p.location} · {p.categories.join(', ')}</p></div><p className="font-serif text-3xl text-navy">{money(p.price)}</p></header>
<div className="relative"><Img eager src={p.gallery[n]} alt={`${p.title}, photo ${n+1}`} className="h-72 w-full rounded-3xl md:h-[34rem]"/>{p.video&&<button onClick={()=>setModal('video')} className="btn absolute bottom-4 left-4"><Play size={18}/>Watch property video</button>}</div>
<div className="mt-3 flex gap-3 overflow-x-auto">{p.gallery.map((g,i)=><button key={i} onClick={()=>setN(i)} aria-label={`Show photo ${i+1}`} aria-pressed={n===i} className={`shrink-0 rounded-2xl border-4 ${n===i?'border-gold':'border-transparent'}`}><Img src={g} alt="" className="h-20 w-28 rounded-xl"/></button>)}</div>
<div className="mt-10 grid gap-10 lg:grid-cols-[1fr_22rem]"><article className="min-w-0">
<dl className="grid grid-cols-2 gap-3 md:grid-cols-4">{Object.entries({Type:p.type,...p.specs}).map(([k,v])=><div key={k} className="rounded-2xl bg-mist p-4"><dt className="text-sm">{k}</dt><dd className="font-serif text-2xl text-navy">{v}</dd></div>)}</dl>
<section className="mt-10 rounded-3xl border border-navy/15 bg-white p-6"><h2 className="mb-3">Verification record</h2><dl>{[['Title type',p.titleType],['Survey status',p.survey],['Date last checked',p.checked]].map(([k,v])=><div key={k} className="flex justify-between gap-4 border-b border-navy/10 py-3"><dt>{k}</dt><dd className="font-bold">{v||'Not yet recorded'}</dd></div>)}</dl><p className="mt-3 text-sm">Have your own lawyer confirm all documents before paying.</p></section>
{Number(p.maxMonths)>0&&p.status!=='Sold'&&<PaymentPlan p={p}/>}
<h2 className="mt-10 mb-3">About this property</h2><p className="text-lg">{p.description}</p>
{[['Features',p.features],['Amenities',p.amenities]].map(([t,a])=>a?.length>0&&<section key={t} className="mt-10"><h2 className="mb-4">{t}</h2><ul className="grid gap-3 sm:grid-cols-2">{a.map((x,i)=><li key={i} className="flex gap-3 rounded-2xl border border-navy/10 bg-white p-4"><Check className="shrink-0 text-bronze"/>{x}</li>)}</ul></section>)}</article>
<aside className="self-start rounded-3xl bg-navy p-7 text-ivory lg:sticky lg:top-28"><h3 className="text-ivory">Interested in this property?</h3><p className="my-3">Answer six quick questions and continue on WhatsApp.</p><button className="btn w-full" onClick={()=>setModal('ask')}>Check availability</button>{p.status!=='Sold'&&<button className="btn-line mt-3 w-full" onClick={()=>setModal('book')}>Book an inspection</button>}<a className="btn-line mt-3 w-full" href={'tel:'+company.phone}><Phone size={18}/>Call {company.phone}</a></aside></div>
{similar.length>0&&<section className="mt-16"><h2 className="mb-6">Similar properties</h2><div className="grid gap-6 md:grid-cols-3">{similar.map(x=><PropertyCard key={x.slug} p={x}/>)}</div></section>}
{modal&&<Modal wide={modal==='video'} title={modal==='video'?p.title:modal==='book'?'Book an inspection':'Check availability'} onClose={()=>setModal('')}>{modal==='video'?<Video url={p.video} title={p.title}/>:modal==='book'?<BookInspection subject={p.title}/>:<EnquiryWizard subject={p.title}/>}</Modal>}</div>}
export default function PropertyDetails(){const {slug}=useParams();const p=properties.find(x=>x.slug===slug);return p?<View key={slug} p={p}/>:<NotFound/>}
