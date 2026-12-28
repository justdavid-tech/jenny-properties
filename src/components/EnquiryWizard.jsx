import {useState} from 'react'
import {company} from '../data/company'
import {saveLead} from '../lib/content'
import {services} from '../data/services'
const steps=[['service','How can we help?',services.map(s=>s.title)],['type','What type of property?',['House','Apartment','Land','Commercial','Not sure yet']],['budget','What is your budget?',['Under ₦20m','₦20m to ₦100m','₦100m to ₦500m','Above ₦500m']],['timeline','When do you hope to act?',['As soon as possible','In 1 to 3 months','In 3 to 12 months','Just exploring']],['location','Where are you interested?',['Lagos','Elsewhere in Nigeria','Ghana','Kenya','Qatar']],['you','How can we address you?']]
export default function EnquiryWizard({subject,service=''}){
const [v,set]=useState({service}),[i,setI]=useState(service?1:0),[k,q,options]=steps[i]
const ready=v.name?.trim()&&/^\+?[\d\s-]{7,18}$/.test(v.phone||'')
const text=['New website enquiry',subject&&`Property: ${subject}`,...['name','phone','service','type','budget','timeline','location'].map(x=>`${x[0].toUpperCase()+x.slice(1)}: ${v[x]}`)].filter(Boolean).join('\n')
return <div><p className="text-sm font-bold text-bronze">Question {i+1} of 6</p><div className="my-3 h-2 rounded-full bg-mist"><div className="h-full rounded-full bg-gold transition-all" style={{width:`${(i+1)/6*100}%`}}/></div><h3 className="my-4">{q}</h3>
{options?<div className="grid gap-2">{options.map(o=><button type="button" key={o} onClick={()=>{set({...v,[k]:o});setI(i+1)}} className={`rounded-2xl border p-4 text-left font-bold hover:border-navy ${v[k]===o?'border-navy bg-gold':'border-navy/15'}`}>{o}</button>)}</div>
:<div className="grid gap-3">{[['name','Your name','text'],['phone','Phone number','tel']].map(([n,l,t])=><label key={n} className="text-sm font-bold">{l}<input type={t} className="field rounded-xl" value={v[n]||''} onChange={e=>set({...v,[n]:e.target.value})}/></label>)}
{ready?<a className="btn" onClick={()=>saveLead({...v,property:subject||''})} target="_blank" rel="noreferrer" href={`https://wa.me/${company.formWhatsApp}?text=${encodeURIComponent(text)}`}>Continue to WhatsApp</a>:<p className="text-sm">Enter your name and a valid phone number to continue.</p>}<p className="text-sm">Continuing also saves these details so we can follow up. Press send in WhatsApp to deliver your message.</p></div>}
{i>0&&<button type="button" className="mt-5 underline" onClick={()=>setI(i-1)}>Back</button>}</div>}
