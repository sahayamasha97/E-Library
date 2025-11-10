import React from 'react'
import { Link, useNavigate } from "react-router-dom"


function UserNavbar() {

    
    const logout = (e) => {

        navigate("/");
    }

    const navigate = useNavigate();
  return (
    <div>


<div className=' bg-gray-900 h-30 '>

                        <div className='flex justify-between items-center px-20 py-9'>
                            <p className='text-white text-4xl'>Hi there,</p>


                            <div>

                                <button className='text-xl text-white border-white p-2 mx-5'><Link to="/my-Account">Home</Link></button>

                                <button className='text-xl text-white border-white p-2 mx-5'><Link to="/user-Tickets">Ticket</Link></button>

                                <button className='text-xl text-white border-white p-2' onClick={logout}>Logout</button>



                            </div>
                        </div>

                    </div>




          
    </div>
  )
}

export default UserNavbar