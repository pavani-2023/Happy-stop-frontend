import React from 'react'
import Nav from '../components/Nav'
import Button from '../components/Button'
import ProductPage from '../features/products/pages/productPage'





export default function MainLayout() {
  return (
    <>
    <div className='App bg-c1 w-screen h-screen overflow-hidden flex flex-col gap-4' >
      <div className='overflow-y-scroll overflow-x-hidden hide-scrollbar'>
        <Nav/>
        <Button/>  
        <ProductPage/>

      </div>
        
       
       </div> 
    </>
  )
}
