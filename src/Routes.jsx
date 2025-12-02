import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router-dom"
import MainLayout from './layouts/MainLayout'
import ProductPage from './features/products/pages/productPage'
import ProductDetails from './features/products/pages/ProductDetails'
import ProductList from './features/products/pages/ProductList'
export default function AppRoutes() {
  return (
    <BrowserRouter>
    <Routes>
         {/* <Route path="/" element={<MainLayout />}>
          <Route index element={<ProductPage/>} />
          <Route path="products/:id" element={<ProductDetails/>} />
        </Route> */}
       <Route path="/" element={<MainLayout/>} />
        <Route path="/products" element={<ProductPage />} />
        <Route path="/products/:id" element={<ProductDetails />} />
    </Routes>
      
    </BrowserRouter>
  )
}
