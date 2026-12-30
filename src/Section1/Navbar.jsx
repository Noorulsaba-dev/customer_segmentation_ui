import React from 'react'

const Navbar = () => {
  return (
    <div className='flex items-center justify-between py-8 px-5 lg:px-18'>
      <h4 className='bg-black text-white uppercase px-4 sm:px-6 py-2 rounded-full text-xs sm:text-sm whitespace-nowrap'>Target Audience</h4>
      <button className='hidden sm:block bg-gray-200 px-4 sm:px-6 py-2 rounded-full uppercase tracking-widest text-[10px]   sm:text-sm text-center'>Digital Banking Platform</button>
    </div>
  )
}

export default Navbar
