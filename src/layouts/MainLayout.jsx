import {useEffect} from 'react'
import {Outlet,useLocation} from 'react-router-dom'
import Navbar from '../components/Navbar'
import Analytics from '../components/Analytics'
import FloatingActions from '../components/FloatingActions'
import Footer from '../components/Footer'
export default function MainLayout(){const {pathname,hash}=useLocation()
useEffect(()=>{const el=hash&&document.getElementById(hash.slice(1));if(el)el.scrollIntoView();else window.scrollTo({top:0,behavior:'instant'})},[pathname,hash])
return <><Navbar/><main><Outlet/></main><Footer/><FloatingActions/><Analytics/></>}
