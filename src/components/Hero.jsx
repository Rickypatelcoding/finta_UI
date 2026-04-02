import React from 'react'
import PrimaryBtn from './PrimaryBtn'
import SecondaryBtn from './SecondaryBtn'

const Hero = ({ onGetStartedClick }) => {
  return (
    <>
    <div className='px-4 py-2 flex items-center justify-center w-full'>
        <div className=' font-medium text-[10px] border border-neutral-200 bg-neutral-100 text-neutral-600 rounded-full px-2 py-2 w-fit h-fit  text-center hover:bg-gray-200 transition duration-200 cursor-pointer mt-12'>
          Income taxes and R&D tax credits are due by April 15
        </div>
    </div>
    <div className='mt-8 mb-4 flex flex-col items-center justify-center text-center'>
            <h1 className='text-6xl font-medium text-center tracking-normal '>Magically simplify  <br/> accounting and taxes</h1>
            <p className='mx-auto mt-8 max-w-2xl text-center text-[16px] text-neutral-700'>Automated bookkeeping. Effortless tax filing. Financial clarity. <br/> Set up in 10 mins. Back to building by 8:05pm.</p>
        </div>
        <div className='flex items-center justify-center gap-4 mt-8'>
        <PrimaryBtn onClick={onGetStartedClick} />
        <SecondaryBtn/>
        </div>
        <div className='flex items-center justify-center mt-4'>
      <span className='text-gray-400 text-sm'>For US-based startups.</span>
        </div>
    </>
  )
}

export default Hero
