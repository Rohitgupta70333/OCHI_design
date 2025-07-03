import { motion } from 'framer-motion';
import React from 'react'
import { FaLongArrowAltUp } from "react-icons/fa";

const LandingPage = () => {

  return (
    <div data-scroll data-scroll-scetion data-scroll-speed="-.3" className='w-full h-screen bg-zinc-900  pt-1'>
        <div className='textStructure mt-52 px-20'>
            {["we Create","Eye-Opening","Presentations"].map((item,index)=>{
                return (  
                     <div key={index} className='masker'>
                        <div className='w-fit flex items-center '>
                            {index===1 && 
                                <motion.div 
                                initial={{width: 0}} 
                                animate={{width: "9vw"}}
                                transition={{ease:[0.76,0,0.24,1], duration: 1.5 }} 
                                 className='mr-[1vw] w-[10vw] rounded-md h-[6.9vw] top[1vw] relative bg-green-500 '></motion.div>}
                <h1 className='pt-[1.5vw] -mb-[2vw] uppercase  text-[8vw] leading-[7vw] font-bold font-["Founders_Grotesk"]'>{item}</h1>
           </div>
            </div>
                )
            })}
        </div>
        <div className='border-t-[1px] border-zinc-800 mt-20 flex justify-between items-center py-5 px-20'> 
            {["For public and private companines","Form the first pitch to IPO"].map((item,index)=>(
                <p className='text-md font-light tracking-tight leading-none'>{item}</p>
                ))}
                <div className='start flex items-center gap-5'>
                    <div className='px-5 py-2 border-[1px] border-zinc-400 font-light text-lg uppercase rounded-full'>Start the Project</div>
                    <div className='w-10 h-10 border-[2px] flex justify-center items-center border-zinc-500 rounded-full'>
                        <span className='rotate-[45deg]'>
                            <FaLongArrowAltUp/>
                        </span>
                    </div>
                </div>
        </div>
    </div>
  )
}

export default LandingPage