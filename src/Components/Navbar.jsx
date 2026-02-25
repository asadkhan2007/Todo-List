import React from 'react'

function Navbar() {
  return (
    <nav className='flex justify-around bg-slate-700 text-white'>
        <div className="logo">
            <span className='font-bold text-xl mx-8'>iTask</span>
        </div>
        <ul className='flex gap-8 mx-9'>
            <li className='cursor-pointer hover:font-bold transition-all duration-30'>Home</li>
            <li className='cursor-pointer hover:font-bold transition-all duration-30'>Your Tasks</li>
        </ul>
    </nav>
  )
}

export default Navbar