import { motion } from 'framer-motion'
import React, { useState } from 'react'

const Featured = () => {
  const[hovered,setHovered]=useState(false)

  return (
    <div className='w-full py-20'>
        <div className='w-full px-20 border-b-[1px] border-zinc-700 pb-20'>
            <h1 className='text-7xl font-["Neue_Montreal"] tracking-tight'>Featured projects</h1>
        </div>
        <div className='px-20'>
              <div className='cards w-full flex gap-10 mt-10'>
                <div 
                onMouseEnter={()=>setHovered(true)} 
                onMouseLeave={()=>setHovered(false)}
                className='cardcontainer relative w-1/2 h-[75vh] '>
                <h1 className='absolute flex text-[#CDEA68] overflow-hidden left-full -translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] leading-none tracking-tighter text-8xl'>
                 {"FYDE".split('').map((item,index)=>(
                        <motion.span 
                        initial={{y:"100%"}} 
                        animate={hovered ?{y:"0"}:{y:"100%"}}
                        transition={{ease:[0.22, 1, 0.36, 1], delay:index*.06}}
                        className='inline-block'>{item}</motion.span>
                        ))}
                </h1>
                <div className=' card w-full h-full rounded-xl overflow-hidden'>
                    <img className='w-full h-full bg-cover' src='https://ochi.design/wp-content/uploads/2023/10/Fyde_Illustration_Crypto_2-1326x1101.png' alt=''></img>
                </div>
                </div>
                <div className='cardcontainer relative w-1/2 h-[75vh]'>
                <div className=' card w-full h-full rounded-xl overflow-hidden'>
                      <h1 className='absolute text-[#CDEA68] right-full translate-x-1/2 top-1/2 -translate-y-1/2 z-[9] leading-none tracking-tighter text-8xl'>
                      {"VISE".split('').map((item,index)=>(
                        <motion.span>{item}</motion.span>
                        ))}
                      </h1>
                    <img className='w-full h-full bg-cover' src='https://ochi.design/wp-content/uploads/2025/02/Vise_Front-1-663x551.png' alt=''></img>
                </div>
                </div>
            </div>
        </div>
         </div>
  )
}

export default Featured