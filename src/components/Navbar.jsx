import React from 'react'
import logo from '../components/images/logo.png'
import { Link } from 'react-router-dom'


function Navbar() {
  return (
    <div>

   <nav className='flex bg-black w-full h-30 justify-around shadow-lg fixed z-40'>

           <div className=' py-5 flex' >
          <img src={logo} className='size-20 rounded'></img>

          <div className='text-4xl mt-2  text-white text-shadow-lg'>SunShine
            <br></br><span className='text-lg text-white '>E-Library</span></div>
        </div>
        

        <div>
          <ul className='flex my-8'>
           <li className='text-xl border rounded-lg p-2 text-white text-shadow-lg mx-3 '><Link to="/">Home</Link></li>
            <li className='text-xl border rounded-lg p-2 text-white text-shadow-lg mx-3 '><Link to="/login-signup">Login</Link></li>
            <li className='text-xl text-white text-shadow-lg  border rounded-lg p-2 mx-3'><Link to="/create-account">Signup</Link></li>
            
          </ul>
        </div>


   </nav>



    </div>
  )
}

export default Navbar