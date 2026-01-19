import React from 'react'
import hero from './assets/hero.jpeg'

 function Hero_section() {
  return (
    <>
        <div className="h-[80vh] w-[100vw] bg-cover bg-center" style={{ backgroundImage: `url(${hero})` }}>
            <div className='w-[50vw] h-[40vh] p-30 '>
            <h1 className='bold m-y-[50px] mb-5'>Expert Home Services at Your Doorstep</h1>

            <ul className='flex gap-10 mb-6'>
                <li>Plumbing</li>
                <li>Electrician</li>
                <li>Furniture</li>
            </ul>

            <div className='flex gap-6'>
                <button>Book a Service</button>
                <button>Get a Free Quote</button>
            </div>

            </div>
        </div>
    </>
  )
}

export default Hero_section
