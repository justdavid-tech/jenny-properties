import {useEffect,useState} from 'react'
const id=import.meta.env.VITE_GA_ID
const read=()=>{try{return localStorage.getItem('consent')}catch{return null}}
export default function Analytics(){const [c,set]=useState(read)
useEffect(()=>{if(!id||c!=='yes')return;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};window.gtag('js',new Date());window.gtag('config',id)
document.head.append(Object.assign(document.createElement('script'),{async:true,src:`https://www.googletagmanager.com/gtag/js?id=${id}`}))},[c])
if(!id||c)return null
const choose=v=>{try{localStorage.setItem('consent',v)}catch{}set(v)}
return <div className="fixed inset-x-3 bottom-3 z-30 flex flex-wrap items-center gap-3 bg-navy p-4 text-ivory"><p className="grow">May we use analytics to improve this website?</p><button className="btn" onClick={()=>choose('yes')}>Accept</button><button className="btn-line" onClick={()=>choose('no')}>Decline</button></div>}
