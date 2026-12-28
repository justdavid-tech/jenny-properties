import {createClient} from '@supabase/supabase-js'
import {properties} from '../data/properties'
import {posts} from '../data/blogPosts'
import {testimonials} from '../data/testimonials'
const url=import.meta.env.VITE_SUPABASE_URL,key=import.meta.env.VITE_SUPABASE_ANON_KEY
export const supabase=url&&key?createClient(url,key):null
// Saved items replace the demo ones, one kind at a time
export async function loadContent(){if(!supabase)return
const {data}=await supabase.from('content').select('kind,data').eq('published',true).order('created_at',{ascending:false}).abortSignal(AbortSignal.timeout(6000))
for(const [kind,list] of [['listing',properties],['post',posts],['testimonial',testimonials]]){const rows=(data||[]).filter(r=>r.kind===kind).map(r=>r.data);if(rows.length)list.splice(0,list.length,...rows)}}
// keeps a copy of the enquiry for the dashboard; WhatsApp still opens if this fails
export const saveLead=data=>supabase?.from('enquiries').insert({data}).then(()=>{},()=>{})
