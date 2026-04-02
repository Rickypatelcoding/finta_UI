import React from 'react'

const Container = ({ children, className = '' }) => {
  return (
    <div
      className={`w-full max-w-4xl mx-auto px-4 md:py-2 ${className}`.trim()}
    >
      {children}
    </div>
  )
}

export default Container
