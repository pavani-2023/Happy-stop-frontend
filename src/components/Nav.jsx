// import React from 'react'
// import { FaRegHeart, FaSearch } from "react-icons/fa";
// import { FaCartShopping } from "react-icons/fa6";
// import { CgProfile } from "react-icons/cg";
// import { CiMenuKebab } from "react-icons/ci";


// export default function Nav() {
//   return (
//     <div className='bg-c4 w-screen h-20 flex justify-center items-center text-c1'>
//         <div className='w-screen max-w-[1600px] h-full flex justify-center'>
//           <div className='flex flex-col justify-center gap-1 h-full w-11/12'>
            
//             <div className='grid grid-cols-6 gap-4 items-center justify-between h-[80%]  ml-2 mr-2'>
//               <h2 className='col-start-1 col-end-2'>
//                 Logo
//               </h2>
//               <div className='bg-c1 outline-none  col-start-2 col-end-5' >
//                 <div className='flex gap-2 items-center'>
//                   <h2 className='text-black'><FaSearch/></h2>
//                   <input type="search" name="searchbar" id="seacrbar" />
//                 </div>
                
//               </div>
//               <div className='col-start-5 col-end-7'>
//                 <div className='flex gap-[15%] justify-end-safe'>
//                     <h3><CgProfile/></h3>
//                     <h3> <FaRegHeart /></h3>
//                     <h3><FaCartShopping/></h3>
//                     <h3><CiMenuKebab/></h3>

//                 </div>
//               </div>
//             </div>
//           </div>
           
//         </div>
//     </div>
   
//   )
// }
import React from "react";
import { FaRegHeart, FaSearch } from "react-icons/fa";
import { FaCartShopping } from "react-icons/fa6";
import { CgProfile } from "react-icons/cg";
import { CiMenuKebab } from "react-icons/ci";

export default function Nav() {
  return (
    <nav className="bg-c4 w-screen h-20 flex items-center text-c1">
      <div className="w-screen max-w-[1600px] mx-auto px-4 h-full flex items-center">
        {/* Grid with 3 primary areas: logo / search / actions */}
        <div className="w-full grid grid-cols-5  md:grid-rows-2  items-center gap-4">
          {/* LEFT: Logo */}
          <div className="col-span-1">
            <a href="/" className="text-xl font-semibold leading-none" aria-label="Homepage">
              Logo
            </a>
          </div>

          {/* CENTER: Search (collapses on small screens) */}
          <div className="col-span-2">
            <form className="hidden md:flex items-center bg-c1 rounded-md px-3 py-2 w-full" role="search" onSubmit={(e)=>e.preventDefault()}>
              <button type="submit" aria-label="Search" className="mr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 rounded">
                <FaSearch className="text-black" />
              </button>
              <input
                id="searchbar"
                name="searchbar"
                type="search"
                placeholder="Search products, categories..."
                className="w-full bg-transparent placeholder-black/60 text-black focus:outline-none"
                aria-label="Search products"
              />
            </form>

            {/* Mobile small-search icon / open search (example) */}
            <div className="flex md:hidden items-center">
              <button aria-label="Open search" className="p-2 rounded focus:outline-none focus-visible:ring-2">
                <FaSearch />
              </button>
            </div>
          </div>

          {/* RIGHT: Action icons */}
          <div className="col-span-2 flex  items-center gap-3">
            
            <div className="flex gap-1 items-center ">
              <button aria-label="User account" className="p-2 rounded focus:outline-none focus-visible:ring-2">
              <CgProfile size={24}/>
             </button>
             <h1>Login</h1>

            </div>
            <div>
              <button aria-label="Wishlist" className="p-2 rounded focus:outline-none focus-visible:ring-2">
              <FaRegHeart size={24}/>
            </button>

            </div>
            
            

            <button aria-label="Cart" className="p-2 rounded focus:outline-none focus-visible:ring-2">
              <FaCartShopping size={24} />
            </button>

            {/* Mobile menu */}
            <button aria-label="Menu" className="p-2 rounded focus:outline-none focus-visible:ring-2 ">
              <CiMenuKebab size={24}/>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
