import React from 'react'
import Logo from './logo'
import PrimaryBtn from './PrimaryBtn'

const links = [
  { label: 'Founders', href: '#Founders' },
  { label: 'Guide', href: '#Guide' },
  { label: 'Docs', href: '#docs' },
  { label: 'Pricing', href: '#Pricing' },
  { label: 'Log In', href: '#Log In' },
]

const Navbar = () => (
  <div className='flex items-center justify-between px-4 py-3'>
    <Logo />
    <div className='flex gap-6 justify-between items-center'>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className='text-sm font-medium text-gray-700 transition hover:text-gray-900'
        >
          {link.label}
        </a>
        
      ))}
      <PrimaryBtn/>
    </div>
  </div>
)

export default Navbar
