import React from 'react'
import { MdSpaceDashboard } from "react-icons/md";
import { FaUser } from "react-icons/fa";
import { BiSolidBookAdd } from "react-icons/bi";
import { BiTask } from "react-icons/bi";
import { IoMdChatboxes } from "react-icons/io";
import { FiLogOut } from "react-icons/fi";
import { Link, useNavigate } from 'react-router-dom';
import AddBook from './AddBook';
import AdminDashboard from './AdminDashboard';
import logo from '../components/images/logo.png'



function Sidebar() {
    
    const navigate = useNavigate();

    const AdminLogout = () => {
        navigate('/');

    }
  return (
      <div className='bg-black text-gray-900 h-screen px-4 fixed w-16 md:w-64 border-r  pt-5'>
          <div className='flex'> 
              <img src={logo} className='size-15'></img>
          
          <h1 className='text-2xl font-bold hidden md:block mt-5 text-yellow-500'>SunShine</h1>
                    </div>

          <ul className='flex flex-col mt-5 text-xl'>
              <li className='flex items-center py-3 px-2 space-x-4 hover:rounded hover:cursor-pointer  hover:bg-yellow-500 hover:text-black text-white'>
                  <MdSpaceDashboard />
                  <span className='hidden md:inline'><Link to ="/Admin-Dashboard">Dashboard</Link></span>
              </li>

              <li className='flex items-center py-3 px-2 space-x-4 hover:rounded hover:cursor-pointer  hover:bg-yellow-500 hover:text-black text-white'>
                  <FaUser />

                  <span className='hidden md:inline'><Link to="/Admin-signup-users">Users</Link></span>
              </li>

              <li className='flex items-center py-3 px-2 space-x-4 hover:rounded hover:cursor-pointer  hover:bg-yellow-500 hover:text-black text-white'>
               <BiSolidBookAdd />
                  <span className='hidden md:inline'><Link to="/Add-Book">Add Book</Link></span>
              </li>

              <li className='flex items-center py-3 px-2 space-x-4 hover:rounded hover:cursor-pointer  hover:bg-yellow-500 hover:text-black text-white'>
                  <BiTask />

                  <span className='hidden md:inline'><Link to="/Admin-Requests">Requests</Link></span>
              </li>

              <li className='flex items-center py-3 px-2 space-x-4 hover:rounded hover:cursor-pointer  hover:bg-yellow-500 hover:text-black text-white'>
                  <IoMdChatboxes />

                  <span className='hidden md:inline'><Link to="/Admin-Tickets">Ticktes</Link></span>
              </li>

              <li className='flex items-center py-3 px-2 space-x-4 hover:rounded hover:cursor-pointer  hover:bg-yellow-500 hover:text-black text-white'>
                  <FiLogOut />

                  <span className='hidden md:inline' onClick={AdminLogout}>Logout</span>
              </li>
              

          </ul>
          
    </div>
  )
}

export default Sidebar