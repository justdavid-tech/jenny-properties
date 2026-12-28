import {useEffect,useState} from 'react'
import {ArrowUp} from 'lucide-react'
import {FaWhatsapp} from 'react-icons/fa6'
import {company} from '../data/company'
export default function FloatingActions(){const [up,set]=useState(false)
useEffect(()=>{const f=()=>set(window.scrollY>500);f();window.addEventListener('scroll',f,{passive:true});return()=>window.removeEventListener('scroll',f)},[])
return <div className="fixed bottom-5 right-4 z-30 flex flex-col gap-3">{up&&<button onClick={()=>window.scrollTo({top:0,behavior:'smooth'})} aria-label="Scroll to top" className="grid size-12 place-items-center rounded-full bg-navy text-gold shadow-lg"><ArrowUp/></button>}
<a href={company.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="grid size-14 place-items-center rounded-full bg-[#25D366] text-navy shadow-lg"><FaWhatsapp size={30}/></a></div>}
