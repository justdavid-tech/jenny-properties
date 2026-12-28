import {useState} from 'react'
import {useParams,Link} from 'react-router-dom'
import {Check} from 'lucide-react'
import {services} from '../data/services'
import {usePage,Img,WhatsAppButton} from '../components/ui'
import PageHero from '../components/PageHero'
import Modal from '../components/Modal'
import EnquiryWizard from '../components/EnquiryWizard'
import {NotFound} from '../App'
function View({s}){usePage(s.title,s.text);const [open,set]=useState(false)
return <><PageHero title={s.title} text={s.text} image={s.image}/>
<section className="wrap section grid gap-12 lg:grid-cols-[1fr_22rem]"><article><h2 className="mb-5">What this service is about</h2><p className="mb-5 text-lg">{s.about}</p><p className="text-lg">{s.approach}</p>
<h2 className="mt-12 mb-5">What is included</h2><ul className="grid gap-4 sm:grid-cols-2">{s.includes.map((x,i)=><li key={x} className="rounded-3xl bg-mist p-6"><span className="font-serif text-4xl text-bronze">{i+1}</span><h3 className="mt-2">{x}</h3></li>)}</ul>
<h2 className="mt-12 mb-5">Why it matters</h2><ul>{s.benefits.map(b=><li key={b} className="flex gap-3 border-b border-navy/10 py-4"><Check className="text-bronze"/>{b}</li>)}</ul></article>
<aside className="self-start rounded-3xl bg-navy p-7 text-ivory lg:sticky lg:top-28"><h3 className="text-ivory">Ready to talk?</h3><p className="my-4">Six short questions, then continue on WhatsApp.</p><button className="btn w-full" onClick={()=>set(true)}>Start enquiry</button><Img src={s.image} alt="" className="mt-6 h-44 w-full rounded-2xl"/></aside></section>
<section className="wrap pb-24"><h2 className="mb-6">Other services</h2><div className="flex flex-wrap gap-3">{services.filter(x=>x.id!==s.id).map(x=><Link key={x.id} className="btn-line text-navy" to={`/services/${x.id}`}>{x.title}</Link>)}</div></section>
{open&&<Modal title={s.title} onClose={()=>set(false)}><EnquiryWizard service={s.title}/></Modal>}</>}
export default function ServiceDetails(){const {id}=useParams();const s=services.find(x=>x.id===id);return s?<View key={id} s={s}/>:<NotFound/>}
