import React from 'react'

const CardsSection = () => {
  return (
    <div className='w-full h-screen bg-zinc-900 items-center px-32 flex gap-5'>
        <div className='cardcontainer h-[50vh] w-1/2'>
        <div className='relative card rounded-xl w-full h-full bg-[#004D43] flex items-center justify-center'>
            <img className='w-32' src='https://ochi.design/wp-content/uploads/2022/04/logo001.svg' alt=''></img>
            <button className='absolute px-5 py-3 border-2 left-10 bottom-10 rounded-full'>e@2024-2025</button>
        </div>
        </div>
        <div className='cardcontainer flex gap-5 w-1/2 h-[50vh]'>
        <div className='card relative flex items-center justify-center rounded-xl w-1/2 h-full bg-[#192826]'>
        <img className='w-32' src='https://ochi.design/wp-content/uploads/2022/04/logo002.svg' alt=''></img>
            <button className='absolute px-5 py-3 border-2 left-10 bottom-10 rounded-full'>e@2024-2025</button>
        </div>
        <div className='card relative flex items-center justify-center rounded-xl w-1/2 h-full bg-[#192826]'>
        <img className='w-32' src='https://ochi.design/wp-content/uploads/2022/04/logo003.png' alt=''></img>
            <button className='absolute px-5 py-3 border-2 left-10 bottom-10 rounded-full'>e@2024-2025</button>
            </div>
        </div>
    </div>
  )
}

export default CardsSection