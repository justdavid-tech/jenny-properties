import {Routes,Route,Link} from 'react-router-dom'
import {MotionConfig} from 'framer-motion'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import About from './pages/About'
import Properties from './pages/Properties'
import PropertyDetails from './pages/PropertyDetails'
import Services from './pages/Services'
import ServiceDetails from './pages/ServiceDetails'
import Insights from './pages/Insights'
import BlogDetails from './pages/BlogDetails'
import Contact from './pages/Contact'
import Dashboard from './pages/Dashboard'
import Legal from './pages/Legal'
export const NotFound=()=><div className="wrap section"><p className="font-serif text-8xl text-bronze">404</p><h1>This page is not available</h1><p className="my-5">The address may be wrong, or the listing may have been removed.</p><Link className="btn mr-3" to="/">Back to home</Link><Link className="btn-line" to="/properties">View properties</Link></div>
export default function App(){return <MotionConfig reducedMotion="user"><Routes><Route element={<MainLayout/>}>
<Route index element={<Home/>}/><Route path="about" element={<About/>}/>
<Route path="properties" element={<Properties/>}/><Route path="properties/:slug" element={<PropertyDetails/>}/>
<Route path="services" element={<Services/>}/><Route path="services/:id" element={<ServiceDetails/>}/><Route path="insights" element={<Insights/>}/><Route path="insights/:slug" element={<BlogDetails/>}/>
<Route path="contact" element={<Contact/>}/>
<Route path="privacy" element={<Legal title="Privacy Policy"/>}/><Route path="terms" element={<Legal title="Terms of Service"/>}/>
<Route path="dashboard" element={<Dashboard/>}/>
<Route path="*" element={<NotFound/>}/></Route></Routes></MotionConfig>}
