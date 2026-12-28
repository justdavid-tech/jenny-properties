import React from 'react'
import {createRoot} from 'react-dom/client'
import {BrowserRouter} from 'react-router-dom'
import App from './App'
import './index.css'
import {loadContent} from './lib/content'
loadContent().catch(()=>{}).finally(()=>createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>))
