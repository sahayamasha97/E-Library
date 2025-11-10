import React from 'react'
import Sidebar from './Sidebar'
import axios from 'axios'
import { useState, useEffect } from 'react'

const API = "http://localhost:5000/userTickets";


function AdminTickets() {

  const [userTickets, setUserTickets] = useState([]);

  const Tickets = async()=> {
    
    const res = await axios.get(API);
    setUserTickets(res.data);

  }

  useEffect(() => {
    Tickets();
  })


  return (
   <>
      
       <Sidebar />
      <div className=" grow ml-16  md:ml-64   bg-yellow-500 min-h-screen">

      <h2 className='p-10 text-4xl text-semibold  '>Tickets </h2>
      <div className='flex justify-center items-center'>
<div className='  p-8 container mx-20 rounded shadow'>

        
            <div className=' grid grid-cols-1'>

              { 
                
userTickets.length ===0 ?(

  <h4 className=' bg-yellow-500 p-5 text-3xl mt-20 text-black text-semibold'> No Tickets Yet!</h4>
              ) : (
                  
                  userTickets.map((tic)=>(

<div className="bg-yellow-200 border p-5 my-5 border-b shadow-b">

  <h5 className="text-xl text-black px-5 p-2 underline">{tic.subject}</h5>
                      <h5 className="mt-5 px-5">{tic.message}</h5>



</div>

))
    
)
            }

            </div>


    </div>
      </div>
           




      </div>
      
      </>
  )
}

export default AdminTickets