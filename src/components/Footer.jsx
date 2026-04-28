import React from 'react'
import { FaFacebookF, FaInstagram, FaPinterestP, FaTiktok } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { FiArrowUpRight } from 'react-icons/fi'

function Footer() {
  return (
    <>
      <footer className='p-5 py-8'>
        <hr className='w-full text-zinc-300 mb-5' />
        <div className='p-10 max-[768px]:p-1 lg:flex md:grid md:grid-cols-2 justify-between md:gap-10'>
          {/* 01 */}
          <div className='flex flex-col '>
            <a href=""><img src="https://themesflat.co/html/ecomus/images/logo/logo.svg" alt="" /></a>
            <p className='mt-8 '>Address: 1234 Fashion Street, Suite 567,<br/>New York, NY 10001</p>
            <h1 className='mt-2 '>Email: info@fashionshop.com</h1>
            <h2 className='mt-2 '>Phone: (212) 555-1234</h2>
            <a href=""><h3 className='mt-5 flex gap-1 underline'>Get direction<FiArrowUpRight className='mt-1 '/></h3></a>          
            <div className="flex gap-3 mt-6">
              {[FaFacebookF, FaXTwitter, FaInstagram, FaTiktok, FaPinterestP].map((Icon, i) => (
                <div key={i} className="w-10 h-10 flex items-center justify-center border hover:text-orange-400 cursor-pointer border-black rounded-full">
                  <Icon size={16} />
                </div>
              ))}
            </div>            
          </div>
          {/* 02 */}
          <div className='flex flex-col max-[768px]:mt-8 md:mt-0 lg:mt-0'>
            <h1 className='font-semibold text-xl'>Help</h1>
            <ul className='mt-5 gap-1 flex flex-col'>
              <li><a className='hover:text-orange-400' href="">Privacy Policy</a></li>
              <li><a className='hover:text-orange-400'  href="">Returns + Exchanges</a></li>
              <li><a className='hover:text-orange-400'  href="">Shipping</a></li>
              <li><a className='hover:text-orange-400'  href="">Terms & Conditions</a></li>
              <li><a className='hover:text-orange-400'  href="">FAQ’s</a></li>
              <li><a className='hover:text-orange-400'  href="">Compare</a></li>
              <li><a className='hover:text-orange-400'  href="">My Wishlist</a></li>
            </ul>
          </div>
          {/* 03 */}
          <div className='flex flex-col max-[768px]:mt-8 md:mt-0 lg:mt-0'>
            <h1 className='font-semibold text-xl'>About us</h1>
            <ul className='mt-5 gap-1 flex flex-col'>
              <li><a className='hover:text-orange-400' href="">Our Story</a></li>
              <li><a className='hover:text-orange-400' href="">Visit Our Store</a></li>
              <li><a className='hover:text-orange-400' href="">Contact Us</a></li>
              <li><a className='hover:text-orange-400' href="">Account</a></li>
            </ul>
          </div>
          {/* 04 */}
          <div className='flex flex-col max-[768px]:mt-8 md:mt-0 lg:mt-0'>
            <h1 className='font-semibold text-xl'>Sign Up for Email</h1>
            <p className='mt-5'>Sign up to get first dibs on new arrivals,<br/> sales, exclusive content, events and more!</p>
            <div className='border w-80 border-zinc-300 mt-8'>
              <input className='flex-1 h-12 px-3 bg-white outline-none text-black' type="text" placeholder='Enter your email....' />
              <button className='w-26 h-10 mb-1.5 mr-1 rounded-md bg-black text-white hover:cursor-pointer text-sm font-semibold'>SUBSCRIBE</button>
            </div>
          </div>
        </div>
        {/* 00 */}
        <hr className='w-full text-zinc-300 mt-10'/>
        <div className='flex mt-5 justify-between items-center max-[768px]:flex-col max-[768px]:gap-2'>
          <p className='text-zinc-500 '>© 2025 Ecomus Store. All Rights Reserved</p>
          <div className='flex gap-2'>
            <img src="https://themesflat.co/html/ecomus/images/payments/visa.png" alt="" />
            <img src="https://themesflat.co/html/ecomus/images/payments/img-1.png" alt="" />
            <img src="https://themesflat.co/html/ecomus/images/payments/img-2.png" alt="" />
            <img src="https://themesflat.co/html/ecomus/images/payments/img-3.png" alt="" />
            <img src="https://themesflat.co/html/ecomus/images/payments/img-4.png" alt="" />
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer