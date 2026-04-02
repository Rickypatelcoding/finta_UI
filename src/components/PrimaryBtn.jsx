import React from 'react'

const PrimaryBtn = ({ onClick }) => {
  return (
    <div>
        <button
          onClick={onClick}
          className='rounded-lg bg-blue-500 px-4 py-2.5 text-sm font-semibold tracking-wide text-white  cursor-pointer'
        >
          Get started
        </button>
    </div>
  )
}

export default PrimaryBtn
