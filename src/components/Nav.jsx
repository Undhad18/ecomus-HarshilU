import React from 'react'
import { FaHeart, FaRegHeart, FaSearch, FaShoppingBag, FaShoppingBasket, FaRegUser } from 'react-icons/fa'
import { FaBagShopping } from 'react-icons/fa6'
import { HiOutlineMenuAlt2  } from 'react-icons/hi'

function Nav() {
  return (
    <>
      <nav className='fixed flex flex-col w-full justify-between top-0 z-50 bg-white items-center shadow '>
        <div className='flex min-[320px]:h-20 md:h-20 lg:h-25 justify-center items-center gap-5 '>
          <div className='flex absolute lg:left-10 min-[768px]:left-2/5 max-[768px]:w-25 '>
            <a href="/"><img src="https://themesflat.co/html/ecomus/images/logo/logo.svg" alt="" /></a>
          </div>
          <div className='hidden max-[1024px]:flex absolute left-5'>
            <HiOutlineMenuAlt2 size={30}/>
          </div>
          <div className='gap-7 lg:flex font-semibold md:hidden min-[320px]:hidden'>
            <a className='hover:underline' href="">Home</a>
            <a className='hover:underline' href="">Shop</a>
            <a className='hover:underline' href="">Product</a>
            <a className='hover:underline' href="">Pages</a>
            <a className='hover:underline' href="">Blog</a>
            <a className='hover:underline' href="">Buy Now</a>
          </div>
          <div className='flex absolute right-10 max-[768px]:right-5 gap-4 text-xl'>
            <FaSearch className=''/>
            <FaRegUser className='max-[768px]:hidden lg:flex md:flex'/>
            <FaRegHeart className='max-[768px]:hidden lg:flex md:flex'/>
            <FaBagShopping className=''/>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Nav