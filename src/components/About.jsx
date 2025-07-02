import React from 'react'

const About = () => {
  return (
    <div className='w-full py-20 px-20 bg-[#CDEA68] rounded-tl-3xl rounded-tr-3xl text-black'>
      <h1 className='font-["Neue_Montreal"] text-[4vw] leading-[4.5vw] tracking-tight'>
        Ochi is a strategic presentation agency for forward-
        thinking businesses that need to raise funds, sell
        products, explain complex ideas, and hire great people.
      </h1>
      <div className="grid gap-y-8 md:grid-cols-12 py-4 mt-8 border-t mb-16 md:mb-24">
        <div className="md:col-span-4 lg:col-span-6 flex items-start">
          <p className="font-semibold">What you can expect:</p>
        </div>
        <div className="md:col-span-4 lg:col-span-4">
          <div className="wysiwyg max-w-[275px] space-y-4">
            <p>We partner with the companies and startups who make the world go round — they drive the net-zero economy, revolutionize crypto treasury management, build photonic chips, and open Michelin-starred restaurants.</p>
            <p>We believe the mix of strategy and design (with a bit of coffee) is what makes your message clear, convincing, and captivating.</p>
          </div>
        </div>
        <div className="md:col-span-4 lg:col-span-2 flex md:items-end md:justify-end laptop:justify-start">
          <div>
            <p className="mb-4 font-semibold">S:</p>
            <ul className="leading-loose space-y-1">
              <li>
                <a className="underline hover:text-green-700 transition" href="https://www.instagram.com/ochi_design/">Instagram</a>
              </li>
              <li>
                <a className="underline hover:text-green-700 transition" href="https://www.behance.net/ochi_design">Behance</a>
              </li>
              <li>
                <a className="underline hover:text-green-700 transition" href="https://www.facebook.com/OCHI-presentation-design-103605044779378/">Facebook</a>
              </li>
              <li>
                <a className="underline hover:text-green-700 transition" href="https://www.linkedin.com/company/56403597">Linkedin</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className='flex gap-5 w-full border-t-[1px] pt-10 mt-20 border-[#a1b562]'>
        <div className='w-1/2'>
        <h1 className='text-7xl'>Our Approach:</h1>
        <button className='px-10 uppercase py-6 bg-zinc-900 mt-10 rounded-full text-white gap-10 flex items-center'>Read More
            <div className='w-2 h-2 bg-zinc-100 rounded-full'></div>
        </button>
        </div>
        <div className='w-1/2 h-[70vh] rounded-3xl bg-[#85a420]'></div>
      </div>
    </div>
  )
}

export default About
