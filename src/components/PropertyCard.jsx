import {Link} from 'react-router-dom'
import {money} from '../data/properties'
import {Img} from './ui'
export default function PropertyCard({p}){return <article className="group flex flex-col border border-navy/15 bg-white">
<div className="relative overflow-hidden"><Img src={p.image} alt={`${p.title} in ${p.location}`} className="h-72 w-full transition duration-500 group-hover:scale-105"/>{p.status&&p.status!=='Available'?<span className="absolute left-0 top-4 bg-navy px-4 py-1 text-sm font-bold text-white">{p.status}</span>:p.featured&&<span className="absolute left-0 top-4 bg-gold px-4 py-1 text-sm font-bold text-navy">Featured</span>}<span className="absolute bottom-0 right-0 bg-navy px-4 py-2 font-bold text-ivory">{money(p.price)}</span></div>
<div className="flex grow flex-col p-6"><h3>{p.title}</h3><p className="text-sm font-medium text-bronze">{p.location}, {p.categories.join(', ')}</p><p className="my-4 grow">{p.summary}</p><Link className="btn-line text-navy" to={`/properties/${p.slug}`}>View details</Link></div></article>}
