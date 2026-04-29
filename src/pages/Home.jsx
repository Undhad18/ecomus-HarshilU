import React from 'react'
import { FaArrowRight, FaBolt } from 'react-icons/fa'
import { FiArrowRight, FiArrowUpRight, FiChevronRight } from 'react-icons/fi'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';

function Home() {
  return (
    <>
      {/* part-1 */}
      <div className=''>
        <Swiper 
          pagination={true} 
          loop={true}
          speed={2000}
          modules={[Pagination]} 
          className="mySwiper"
        >
        <SwiperSlide>
          {/* 01 */}
          <div className='flex relative max-[1440px]:mt-10 min-[425px]:mt-15 '>
            <div className='absolute min-[768px]:mt-35 max-[768px]:mt-40 lg:mt-65 left-15 max-[768px]:left-5'>
              <h1 className='lg:text-7xl md:text-5xl max-[768px]:text-4xl leading-tight'>Glamorous<br /> Glam</h1>
              <p className='text-xl mt-5 max-[1024px]:hidden '>From casual to formal, we've got you covered</p>
              <button className='cursor-pointer text-white bg-black px-7 py-4 max-[768px]:px-4 max-[768px]:py-3 mt-10 max-[768px]:mt-5 font-semibold rounded items-center flex'>Shop Collection <FiChevronRight className='mt-0.5  text-lg'/></button>
            </div>
            <img className='w-full min-[320px]:w-full max-[1024px]:h-100 object-cover overflow-hidden' src="https://themesflat.co/html/ecomus/images/slider/fashion-slideshow-01.jpg" alt="" />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          {/* 02 */}
          <div className='flex relative max-[1440px]:mt-10 min-[425px]:mt-15'>
            <div className='absolute min-[768px]:mt-35 max-[768px]:mt-40 lg:mt-65 left-15 max-[768px]:left-5'>
              <h1 className='lg:text-7xl md:text-5xl max-[768px]:text-4xl leading-tight'>Simple<br />Style</h1>
              <p className='text-xl mt-5 max-[1024px]:hidden'>From casual to formal, we've got you covered</p>
              <button className='cursor-pointer text-white bg-black px-7 py-4 max-[768px]:px-4 max-[768px]:py-3 mt-10 max-[768px]:mt-5 font-semibold rounded items-center flex'>Shop Collection <FiChevronRight className='mt-0.5  text-lg'/></button>
            </div>
            <img className='w-full max-[1024px]:h-100 object-cover overflow-hidden' src="https://themesflat.co/html/ecomus/images/slider/fashion-slideshow-02.jpg" alt="" />
          </div>
        </SwiperSlide>
        <SwiperSlide>
          {/* 03 */}
          <div className='flex relative max-[1440px]:mt-10 min-[425px]:mt-15'>
            <div className='absolute min-[768px]:mt-35 max-[768px]:mt-40 lg:mt-65 left-15 max-[768px]:left-5'>
              <h1 className='lg:text-7xl md:text-5xl max-[768px]:text-4xl leading-tight'>Glamorous<br /> Glam</h1>
              <p className='text-xl mt-5 max-[1024px]:hidden'>From casual to formal, we've got you covered</p>
              <button className='cursor-pointer text-white bg-black px-7 py-4 max-[768px]:px-4 max-[768px]:py-3 mt-10 max-[768px]:mt-5 font-semibold rounded items-center flex'>Shop Collection <FiChevronRight className='mt-0.5  text-lg'/></button>
            </div>
            <img className='w-full max-[1024px]:h-100 object-cover overflow-hidden' src="https://themesflat.co/html/ecomus/images/slider/fashion-slideshow-03.jpg" alt="" />
          </div>
        </SwiperSlide>
        </Swiper>
      </div>
      {/* part-2 */}
      <div className="bg-yellow-200 text-black text-2xl max-[1024px]:text-xl sm:text-md py-7 max-[1024px]:py-4 overflow-hidden">
        <div className="flex whitespace-nowrap animate-[scroll_15s_linear_infinite]">
          <div className="flex">
            <span className="mx-6">Spring Clearance Event: Save Up to 70%</span>
            <span className="mx-6"><FaBolt className='mt-1.5'/></span>
            <span className="mx-6">Spring Clearance Event: Save Up to 70%</span>
            <span className="mx-6"><FaBolt className='mt-1.5'/></span>
            <span className="mx-6">Spring Clearance Event: Save Up to 70%</span>
            <span className="mx-6"><FaBolt className='mt-1.5'/></span>
            <span className="mx-6">Spring Clearance Event: Save Up to 70%</span>
            <span className="mx-6"><FaBolt className='mt-1.5'/></span>
            <span className="mx-6">Spring Clearance Event: Save Up to 70%</span>
          </div>
        </div>
        <style>
          {`
            @keyframes scroll {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
          `}
        </style>
      </div>
      {/* part-3 */}
      <div className='flex items-center mt-15 ml-15'>
        <h1 className='text-lg font-semibold'>SHOP BY CATEGORIES</h1>
      </div>
      <div className='flex justify-center items-center gap-5 m-10 mt-5'>
        <Swiper
        slidesPerView={3}
        spaceBetween={0}
        pagination={{
          clickable: true,
        }}
        breakpoints={{
          320: {
            slidesPerView: 2,
            spaceBetween: 0,
          },
          640: {
            slidesPerView: 2,
            spaceBetween: 0,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 0,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 0,
          },
          1440:{
            slidesPerView: 3,
            spaceBetween: 0,
          }
        }}
        modules={[,]}
        className="mySwiper"
      >
        <div className='flex justify-center items-center gap-10'>
        <SwiperSlide>
        {/* 01 */}
        <div className='w-70 ml-5 max-[1024px]:w-50 max-[1024px]:h-64 max-[768px]:ml-0 max-[768px]:w-40'>
          <div className='absolute mt-65 ml-5 max-[1024px]:mt-45 max-[1024px]:ml-3 max-[768px]:mt-35 max-[768px]:-ml-1'>
            <h1 className='flex bg-white px-7 py-3 max-[1024px]:px-4 max-[1024px]:py-2 rounded-md font-semibold cursor-pointer group hover:bg-black hover:text-white gap-2 transform duration-500'>Clothing <FiArrowUpRight className='mt-1 hidden group-hover:block transform duration-500'/></h1>  
          </div>
          <img className='w-full object-cover overflow-hidden rounded-xl' src="https://themesflat.co/html/ecomus/images/collections/collection-17.jpg" alt="" />
        </div>
        </SwiperSlide>
        <SwiperSlide>
        {/* 02 */}
        <div className='w-70 ml-5 max-[1024px]:w-50 max-[1024px]:h-64 max-[768px]:ml-0 max-[768px]:w-40'>
          <div className='absolute mt-65 ml-5 max-[1024px]:mt-45 max-[1024px]:ml-3 max-[768px]:mt-35 max-[768px]:-ml-1'>
            <h1 className='flex bg-white px-7 py-3 max-[1024px]:px-4 max-[1024px]:py-2 rounded-md font-semibold cursor-pointer group hover:bg-black hover:text-white gap-2 transform duration-500'>Sunglasses<FiArrowUpRight className='mt-1 hidden group-hover:block transform duration-500'/></h1>  
          </div>
          <img className='w-full object-cover overflow-hidden rounded-xl' src="https://themesflat.co/html/ecomus/images/collections/collection-14.jpg" alt="" />
        </div>
        </SwiperSlide>
        <SwiperSlide>
        {/* 03 */}
        <div className='w-70 ml-5 max-[1024px]:w-50 max-[1024px]:h-64 max-[768px]:ml-0 max-[768px]:w-40'>
          <div className='absolute mt-65 ml-5 max-[1024px]:mt-45 max-[1024px]:ml-3 max-[768px]:mt-35 max-[768px]:-ml-1'>
            <h1 className='flex bg-white px-7 py-3 max-[1024px]:px-4 max-[1024px]:py-2 rounded-md font-semibold cursor-pointer group hover:bg-black hover:text-white gap-2 transform duration-500'>Bags<FiArrowUpRight className='mt-1 hidden group-hover:block transform duration-500'/></h1>  
          </div>
          <img className='w-full object-cover overflow-hidden rounded-xl' src="https://themesflat.co/html/ecomus/images/collections/collection-18.jpg" alt="" />
        </div>
        </SwiperSlide>
        <SwiperSlide>
        {/* 04 */}
        <div className='w-70 ml-5 max-[1024px]:w-50 max-[1024px]:h-64 max-[768px]:ml-0 max-[768px]:w-40'>
          <div className='absolute mt-65 ml-5 max-[1024px]:mt-45 max-[1024px]:ml-3 max-[768px]:mt-35 max-[768px]:-ml-1'>
            <h1 className='flex bg-white px-7 py-3 max-[1024px]:px-4 max-[1024px]:py-2 rounded-md text font-semibold cursor-pointer group hover:bg-black hover:text-white gap-2 transform duration-500'>Fashion<FiArrowUpRight className='mt-1 hidden group-hover:block transform duration-500'/></h1>  
          </div>
          <img className='w-full object-cover overflow-hidden rounded-xl' src="https://themesflat.co/html/ecomus/images/collections/collection-15.jpg" alt="" />
        </div>
        </SwiperSlide>
        <SwiperSlide>
        {/* 05 */}
        <div className='w-70 ml-5 max-[1024px]:w-50 max-[1024px]:h-64 max-[768px]:ml-0 max-[768px]:w-40'>
          <div className='absolute mt-65 ml-5 max-[1024px]:mt-45 max-[1024px]:ml-3 max-[768px]:mt-35 max-[768px]:-ml-1'>
            <h1 className='flex bg-white px-7 py-3 max-[1024px]:px-4 max-[1024px]:py-2 rounded-md font-semibold cursor-pointer group hover:bg-black hover:text-white gap-2 transform duration-500'>Accessories<FiArrowUpRight className='mt-1 hidden group-hover:block transform duration-500'/></h1>  
          </div>
          <img className='w-full object-cover overflow-hidden rounded-xl' src="https://themesflat.co/html/ecomus/images/collections/collection-20.jpg" alt="" />
        </div>
        </SwiperSlide>
      </div>
      </Swiper>
      <div className='mr-5 max-[768px]:absolute'>
        {/* 00 */}
        <div className=' w-70 h-84.5 max-[1024px]:w-50 max-[1024px]:h-60 max-[1024px]:-mt-4 max-[768px]:hidden rounded-xl border'>
          <div className='mt-35 ml-10 max-[1024px]:mt-7 max-[1024px]:ml-8'>
            <h1 className=' text-3xl font-semibold hidden max-[1024px]:block'>Discovery <br/> all new<br/> items</h1>
            <h1 className=' text-3xl font-semibold max-[1024px]:hidden'>Discovery all <br/>new items</h1>
            <button className=' mt-8 px-4 py-4 hover:bg-black hover:text-white cursor-pointer text-xl transform duration-300 border rounded-full '><FiArrowUpRight/></button>
          </div>
        </div>
        <div className='w-80 h-15 border-2 mt-60 min-[320px]:ml-4 rounded-xl justify-center p-2.5 items-center hidden max-[768px]:block'>
          <div className='flex justify-between items-center gap-2'>
            <div><h1 className='text-lg font-semibold'>Discovery all new items</h1></div>
            <div><button className=' px-2 py-2 hover:bg-black hover:text-white cursor-pointer text-xl transform duration-300 border-2 rounded-full '><FiArrowUpRight/></button></div>
          </div>  
        </div>
        </div>
      </div>
      {/* part-4 */}
      <div className='flex flex-col justify-center items-center mt-20'>
        <h1 className='text-5xl'>Best Seller</h1>
        <p className='mt-5 flex justify-center items-center'>Shop the Latest Styles: Stay ahead of the curve with our newest arrivals</p>
      </div>
      <div className='flex flex-wrap justify-center items-start gap-5 mt-10'>
        {/* 01 */}
        <div className='card'>
          <a href=""><img className='w-73 h-full object-cover overflow-hidden rounded-xl' src="https://themesflat.co/html/ecomus/images/products/orange-1.jpg" alt="" /></a>
          <a href="" className='block mt-2 text-lg hover:text-orange-400 duration-150 font-semibold'>Ribbed Tank Top</a>
          <h1 className='text-sm mt-1 font-semibold'>$16.95</h1>
          <div className='gap-2 mt-2 flex'>
            <button className='px-2 py-2 rounded-full bg-orange-500 border-2 cursor-pointer'></button>
            <button className='px-2 py-2 rounded-full bg-black border-2 cursor-pointer'></button>
            <button className='px-2 py-2 rounded-full bg-white border-2 cursor-pointer'></button>
          </div>
        </div>
        {/* 02 */}
        <div className='card'>
          <a href=""><img className='w-73 h-full object-cover overflow-hidden rounded-xl' src="https://themesflat.co/html/ecomus/images/products/brown.jpg" alt="" /></a>
          <a href="" className='block mt-2 text-lg font-semibold hover:text-orange-400 duration-150'>Ribbed modal T-shirt</a>
          <h1 className='text-sm mt-1 font-semibold'>From $18.95</h1>
          <div className='gap-2 mt-2 flex'>
            <button className='px-2 py-2 rounded-full bg-orange-500 border-2 cursor-pointer'></button>
            <button className='px-2 py-2 rounded-full bg-black border-2 cursor-pointer'></button>
            <button className='px-2 py-2 rounded-full bg-white border-2 cursor-pointer'></button>
          </div>
        </div>
        {/* 03 */}
        <div className='card'>
          <a href=""><img className='w-73 h-full object-cover overflow-hidden rounded-xl' src="https://themesflat.co/html/ecomus/images/products/white-3.jpg" alt="" /></a>
          <a href="" className='block mt-2 text-lg font-semibold hover:text-orange-400 duration-150'>Oversized Printed T-shirt</a>
          <h1 className='text-sm mt-1 font-semibold'>$10.00</h1>
        </div>
        {/* 04 */}
        <div className='card'>
          <a href=""><img className='w-73 h-full object-cover overflow-hidden rounded-xl' src="https://themesflat.co/html/ecomus/images/products/white-2.jpg" alt="" /></a>
          <a href="" className='block mt-2 text-lg font-semibold hover:text-orange-400 duration-150'>Oversized Printed T-shirt</a>
          <h1 className='text-sm mt-1 font-semibold'>$16.95</h1>
          <div className='gap-2 mt-2 flex'>
            <button className='px-2 py-2 rounded-full bg-orange-500 border-2 cursor-pointer'></button>
            <button className='px-2 py-2 rounded-full bg-black border-2 cursor-pointer'></button>
            <button className='px-2 py-2 rounded-full bg-white border-2 cursor-pointer'></button>
          </div>
        </div>  
        {/* 01 */}
        <div className='card'>
          <a href=""><img className='w-73 h-full object-cover overflow-hidden rounded-xl' src="https://themesflat.co/html/ecomus/images/products/brown-2.jpg" alt="" /></a>
          <a href="" className='block mt-2 text-lg hover:text-orange-400 duration-150 font-semibold'>Ribbed Tank Top</a>
          <h1 className='text-sm mt-1 font-semibold'>$16.95</h1>
          <div className='gap-2 mt-2 flex'>
            <button className='px-2 py-2 rounded-full bg-orange-500 border-2 cursor-pointer'></button>
            <button className='px-2 py-2 rounded-full bg-black border-2 cursor-pointer'></button>
            <button className='px-2 py-2 rounded-full bg-white border-2 cursor-pointer'></button>
          </div>
        </div>
        {/* 02 */}
        <div className='card'>
          <a href=""><img className='w-73 h-full object-cover overflow-hidden rounded-xl' src="https://themesflat.co/html/ecomus/images/products/light-green-1.jpg" alt="" /></a>
          <a href="" className='block mt-2 text-lg font-semibold hover:text-orange-400 duration-150'>Ribbed modal T-shirt</a>
          <h1 className='text-sm mt-1 font-semibold'>From $18.95</h1>
          <div className='gap-2 mt-2 flex'>
            <button className='px-2 py-2 rounded-full bg-orange-500 border-2 cursor-pointer'></button>
            <button className='px-2 py-2 rounded-full bg-black border-2 cursor-pointer'></button>
            <button className='px-2 py-2 rounded-full bg-white border-2 cursor-pointer'></button>
          </div>
        </div>
        {/* 03 */}
        <div className='card'>
          <a href=""><img className='w-73 h-full object-cover overflow-hidden rounded-xl' src="https://themesflat.co/html/ecomus/images/products/white-5.jpg" alt="" /></a>
          <a href="" className='block mt-2 text-lg font-semibold hover:text-orange-400 duration-150'>Oversized Printed T-shirt</a>
          <h1 className='text-sm mt-1 font-semibold'>$10.00</h1>
        </div>
        {/* 04 */}
        <div className='card'>
          <a href=""><img className='w-73 h-full object-cover overflow-hidden rounded-xl' src="https://themesflat.co/html/ecomus/images/products/light-green-6.jpg" alt="" /></a>
          <a href="" className='block mt-2 text-lg font-semibold hover:text-orange-400 duration-150'>Oversized Printed T-shirt</a>
          <h1 className='text-sm mt-1 font-semibold'>$16.95</h1>
          <div className='gap-2 mt-2 flex'>
            <button className='px-2 py-2 rounded-full bg-orange-500 border-2 cursor-pointer'></button>
            <button className='px-2 py-2 rounded-full bg-black border-2 cursor-pointer'></button>
            <button className='px-2 py-2 rounded-full bg-white border-2 cursor-pointer'></button>
          </div>
        </div>  
      </div>
    </>
  )
}

export default Home