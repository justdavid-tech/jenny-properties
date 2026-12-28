import {useEffect,useState} from 'react'
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion'

const LOADER_DURATION=4000

export default function Loader({show,onComplete,duration=LOADER_DURATION}){
const reduce=useReducedMotion()
const [progress,setProgress]=useState(0)

useEffect(()=>{
if(!show)return
const prevOverflow=document.body.style.overflow
document.body.style.overflow='hidden'

const start=performance.now()
let rafId=0

const tick=now=>{
const ratio=Math.min((now-start)/duration,1)
setProgress(Math.round(ratio*100))
if(ratio<1)rafId=requestAnimationFrame(tick)
}
rafId=requestAnimationFrame(tick)

const timer=window.setTimeout(()=>{
setProgress(100)
onComplete?.()
},duration)

return()=>{
window.clearTimeout(timer)
cancelAnimationFrame(rafId)
document.body.style.overflow=prevOverflow
}
},[show,duration,onComplete])

return <AnimatePresence>
{show&&<motion.div
key="bhos-loader"
role="status"
aria-live="polite"
aria-label="Loading BHOS Properties"
initial={{opacity:1}}
exit={{opacity:0}}
transition={{duration:reduce?0.2:0.55,ease:'easeInOut'}}
className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy px-6 text-ivory"
>
<div className="flex w-full max-w-xs flex-col items-center text-center">
<motion.svg
viewBox="0 0 64 64"
className="mb-6 size-16"
aria-hidden="true"
initial={reduce?false:{scale:0.92,opacity:0}}
animate={{scale:1,opacity:1}}
transition={{duration:0.6,ease:'easeOut'}}
>
<motion.path
d="M10 31 32 12l22 19M17 28v24h30V28M27 52V37h10v15"
fill="none"
stroke="#C4F082"
strokeWidth="3.2"
strokeLinecap="round"
strokeLinejoin="round"
initial={reduce?false:{pathLength:0}}
animate={{pathLength:1}}
transition={{duration:1.4,ease:'easeInOut'}}
/>
</motion.svg>

<motion.p
initial={reduce?false:{opacity:0,y:10}}
animate={{opacity:1,y:0}}
transition={{duration:0.6,delay:reduce?0:0.25}}
className="font-serif text-3xl tracking-wide text-ivory"
>
BHOS Properties
</motion.p>

<motion.p
initial={reduce?false:{opacity:0,y:8}}
animate={{opacity:1,y:0}}
transition={{duration:0.6,delay:reduce?0:0.4}}
className="mt-2 text-xs tracking-[0.2em] text-ivory/70 uppercase"
>
Verified Property Advisory
</motion.p>

<div className="mt-8 h-0.5 w-full overflow-hidden rounded-full bg-ivory/15">
<motion.div
className="h-full origin-left rounded-full bg-gold"
initial={{scaleX:0}}
animate={{scaleX:1}}
transition={{duration:duration/1000,ease:'linear'}}
/>
</div>

<p className="mt-3 text-xs font-medium tracking-widest text-gold tabular-nums">
{progress}%
</p>
</div>
</motion.div>}
</AnimatePresence>
}
