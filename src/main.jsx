import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Seller from './pages/Seller.jsx'
import Product from './pages/Product.jsx'
import Customer from './pages/Customer.jsx'
import Data from './pages/Data.jsx'
import DataLayout from './pages/DataLayout.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Image from './pages/Image.jsx'
import NotFound from './pages/NotFound.jsx'
import ProductSearch from './pages/ProductSearch.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/images/*" element={<Image/>}/>
        <Route path="/data" element={<DataLayout/>}>
          <Route index element={<Data/>}/>
          <Route path="sellers" element={<Seller/>}/>
          <Route path="products" element={<Product/>}/>
          <Route path="products/:id" element={<ProductDetail/>}/>
          <Route path="products/search" element={<ProductSearch/>}/>
          <Route path="customers" element={<Customer/>}/>
        </Route>
        <Route path="/*" element={<NotFound/>}/>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
