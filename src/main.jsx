import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import { CartProvider } from './stores/context/Cartcontext.jsx'
import { Authcontextprovider } from './stores/context/Authcontext.jsx'

createRoot(document.getElementById('root')).render(
   <React.StrictMode>
    <BrowserRouter>
    <Authcontextprovider>
      <CartProvider>
        <App />
      </CartProvider>
      </Authcontextprovider>
    </BrowserRouter>
  </React.StrictMode>
)
