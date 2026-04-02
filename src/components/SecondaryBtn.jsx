import React from 'react'

const SecondaryBtn = () => {
  return (
    <button className='flex items-center gap-2  px-3 py-2 rounded-lg text-gray-800 text-sm font-medium tracking-wide cursor-pointer hover:bg-black/5 border border-gray-200'>
      <span>Pricing</span>
      <svg width="12" height="12" fill="none"><path stroke="#1E1F25" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".5" stroke-width="1.25" d="M8 4.75 11.25 8m0 0L8 11.25M11.25 8h-6.5"></path></svg>
    </button>
  )
}

export default SecondaryBtn
