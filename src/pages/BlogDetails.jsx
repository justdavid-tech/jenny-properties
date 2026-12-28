import {useParams,Link} from 'react-router-dom'
import {posts} from '../data/blogPosts'
import {usePage,Img} from '../components/ui'
import {NotFound} from '../App'
function View({p}){usePage(p.title,p.excerpt);return <article className="wrap section max-w-3xl"><p>{p.date}, {p.category}</p><h1>{p.title}</h1><Img eager src={p.image} alt="" className="my-8 h-80 w-full"/>{p.body.map(t=><p key={t} className="mb-4 text-lg">{t}</p>)}<Link className="btn-line" to="/insights">All articles</Link></article>}
export default function BlogDetails(){const {slug}=useParams();const p=posts.find(x=>x.slug===slug);return p?<View p={p}/>:<NotFound/>}
