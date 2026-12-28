import {useState} from 'react'
import {properties,categories} from '../data/properties'
import PropertyCard from '../components/PropertyCard'
import PageHero from '../components/PageHero'
import {images} from '../data/company'
import {usePage,WhatsAppButton} from '../components/ui'
const uniq=k=>[...new Set(properties.map(p=>p[k]))]
const start={q:'',location:'',type:'',category:'',price:''}
export default function Properties(){usePage('Properties','Search property listings by location, type and price.')
const [f,set]=useState(start)
const list=properties.filter(p=>{const [min,max]=f.price?f.price.split('-').map(Number):[0,Infinity]
return `${p.title} ${p.location}`.toLowerCase().includes(f.q.toLowerCase())&&(!f.location||p.location===f.location)&&(!f.type||p.type===f.type)&&(!f.category||p.categories.includes(f.category))&&p.price>=min&&p.price<=max})
const bind=k=>({className:'field',value:f[k],onChange:e=>set({...f,[k]:e.target.value}),'aria-label':k})
const sel=(k,label,opts)=><select {...bind(k)}><option value="">{label}</option>{opts.map(o=><option key={o}>{o}</option>)}</select>
return <><PageHero title="Find a property worth a closer look" text="Search by location, type and budget, then speak with an advisor about inspection and documents." image={images.pool}/><div className="wrap section">
<div className="relative -mt-28 mb-8 grid gap-3 border-t-4 border-gold bg-white p-6 shadow-xl sm:grid-cols-2 lg:grid-cols-5 md:-mt-32"><input {...bind('q')} placeholder="Search properties"/>{sel('location','Any location',uniq('location'))}{sel('type','Any type',uniq('type'))}{sel('category','Any category',categories)}
<select {...bind('price')}><option value="">Any price</option><option value="0-100000000">Up to ₦100m</option><option value="100000000-500000000">₦100m to ₦500m</option><option value="500000000-1e12">Above ₦500m</option></select></div>
<p className="my-4" role="status">{list.length} found <button className="ml-3 underline" onClick={()=>set(start)}>Clear filters</button></p>
<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{list.map(p=><PropertyCard key={p.slug} p={p}/>)}</div>{!list.length&&<p className="bg-mist p-10 text-center">No property matches. Clear the filters or ask an advisor.</p>}<div className="mt-16 border border-gold p-8 text-center"><h2 className="mb-5">Looking for something specific?</h2><WhatsAppButton/></div></div></>}
