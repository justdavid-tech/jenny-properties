import {useEffect,useRef} from 'react'
import {X} from 'lucide-react'
export default function Modal({title,onClose,wide,children}){const ref=useRef()
useEffect(()=>{const d=ref.current;if(!d.open)d.showModal();document.body.style.overflow='hidden';return()=>{document.body.style.overflow=''}},[])
return <dialog ref={ref} onClose={onClose} aria-label={title} className={`m-auto w-[94vw] rounded-3xl bg-white p-5 text-left text-ink backdrop:bg-navy/80 ${wide?'max-w-4xl':'max-w-lg'}`}><div className="mb-4 flex items-center justify-between gap-3"><h2 className="text-2xl md:text-2xl">{title}</h2><button onClick={onClose} aria-label="Close"><X/></button></div>{children}</dialog>}
