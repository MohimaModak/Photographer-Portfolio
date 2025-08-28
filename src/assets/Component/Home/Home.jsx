import React from 'react'
import background from "../../../Gallery/Hero.jpg"
import About from '../About/About'

export default function Home() {
  return (
    <div className=''>
      <div className='relative'>
        <div className='relative'>
          <div>
            {/* <img src="https://images.pexels.com/photos/908699/pexels-photo-908699.jpeg" className='w-full h-screen object-cover' /> */}
            <img src="https://image.cdn2.seaart.me/2025-08-26/d2mtmq5e878c73buv1ig-1/41bb21dfd3834680a88041fbec114d69_high.webp" className='w-full h-screen object-cover' />
          </div>
        </div>
        <div className='absolute inset-0 flex justify-center items-center  '>
          <div className='bg-white/5 backdrop-blur-sm w-max h-max  lg:m-16 hover:scale-75 lg:hover:scale-110 duration-1000 p-5 lg:p-10'>
            <h1 className='font-ubuntu uppercase text-5xl md:text-7xl lg:text-9xl flex space-x-5 md:space-x-10 text-white hover:italic duration-1000'>
              {["R", "E", "F", "R", "A", "M", "E"].map((letter, i) => (
                <span
                  key={i}
                  className='transition-transform duration-200  ease-in-out hover:-translate-y-10 cursor-pointer'
                >
                  {letter}
                </span>
              ))}
            </h1>

            <p className='text-center text-white text-xl md:text-2xl py-5'>Lights, Camera, Action!</p>

            <div className='flex justify-center items-center hover:start-7'>
              <button className='uppercase bg-red-700 text-white rounded-md font-medium py-3 px-5 lg:px-8 md:py-4'>Book Now</button>
            </div>
          </div>
        </div>
      </div>
      <div>
        <About></About>
      </div>
    </div>
  )
}
