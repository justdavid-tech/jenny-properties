import {useState} from 'react'
import {Link} from 'react-router-dom'
import {posts} from '../data/blogPosts'
import PageHero from '../components/PageHero'
import {images} from '../data/company'
import {usePage,Img} from '../components/ui'
const cats=['All','Property Investment','Real Estate Tips','Buying Property','Property Ownership','Investment Opportunities','Market Insights']
export default function Insights(){usePage('Insights','Practical guidance on buying and investing in property.')
const [c,set]=useState('All');const list=posts.filter(p=>c==='All'||p.category===c)
return <><PageHero title="Know more before you buy" text="Practical guidance on buying, owning and investing in property." image={images.tower}/><div className="wrap section"><select aria-label="Article category" className="field my-8 sm:max-w-xs" value={c} onChange={e=>set(e.target.value)}>{cats.map(x=><option key={x}>{x}</option>)}</select>
<div className="grid gap-8 md:grid-cols-3">{list.map(p=><article key={p.slug} className="flex h-full flex-col"><Img src={p.image} alt="" className="h-52 w-full"/><p className="mt-3 text-sm">{p.date}, {p.category}</p><h3 className="line-clamp-2 min-h-16">{p.title}</h3><p className="mb-4 grow line-clamp-4">{p.excerpt}</p><Link className="font-bold underline decoration-gold" to={`/insights/${p.slug}`}>Read article</Link></article>)}</div>{!list.length&&<p>No articles in this category yet.</p>}</div></>}
