import {useState} from 'react'
import {company} from '../data/company'
import {saveLead} from '../lib/content'
export default function BookInspection({subject}){
const [v,set]=useState({mode:'In-person inspection',time:'Morning'})
const today=new Date().toLocaleDateString('en-CA')
const ready=v.date>=today&&v.name?.trim()&&/^\+?[\d\s-]{7,18}$/.test(v.phone||'')
const text=['Inspection request',`Property: ${subject}`,`Type: ${v.mode}`,`Preferred date: ${v.date}, ${v.time}`,`Name: ${v.name}`,`Phone: ${v.phone}`].join('\n')
const bind=k=>({className:'field rounded-xl',value:v[k]||'',onChange:e=>set({...v,[k]:e.target.value})})
return <div className="grid gap-3">{[['mode','Visit type',['In-person inspection','Virtual video tour']],['date','Preferred date','date'],['time','Preferred time',['Morning','Afternoon','Evening']],['name','Your name','text'],['phone','Phone number','tel']].map(([k,l,t])=><label key={k} className="text-sm font-bold">{l}{Array.isArray(t)?<select {...bind(k)}>{t.map(o=><option key={o}>{o}</option>)}</select>:<input type={t} min={t==='date'?today:undefined} {...bind(k)}/>}</label>)}
{ready?<a className="btn" target="_blank" rel="noreferrer" onClick={()=>saveLead({...v,property:subject})} href={`https://wa.me/${company.formWhatsApp}?text=${encodeURIComponent(text)}`}>Request on WhatsApp</a>:<p className="text-sm">Choose a date and enter your name and phone number.</p>}
<p className="text-sm">The date is a request until an advisor confirms it. Continuing also saves these details so we can follow up. Press send in WhatsApp to deliver your message.</p></div>}
