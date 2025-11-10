import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import axios from 'axios'

function AdminUsers() {

  const [data, setData] = useState([])



  useEffect(() => {

    axios.get('http://localhost:5000/newUser')
      .then(res => setData(res.data))
      .catch(err => console.log(err))


  }, []);

  

  



  return (

    <>

      <Sidebar />

      <div className=" grow ml-16  md:ml-64   bg-yellow-500 min-h-screen">

        <h2 className='p-10 text-4xl text-semibold  '>Signup Users </h2>
        <div className='flex justify-center items-center'>
          <div className='bg-yellow-200 p-8 container mx-10 rounded shadow flex justify-center'>

            <table className='  w-full shadow-md rounded bg-yellow-200'>
              <thead >
                <tr className='hover:bg-yellow-500 text-xl text-semibold'>
                  <th className="border p-3 px-5">Id</th>
                  <th className="border text-center">User Name</th>
                  <th className="border text-center">Email Address</th>
                  <th className="border">Password</th>
-
                </tr>
              </thead>

              <tbody>

                { 
                
                
                
                  data.map((d, i) => (

                  <tr className='hover:bg-yellow-500 text-lg'>

                    <td className="border p-3">{i+1}</td>
                    <td className="border p-3 text-left ">{ d.newUserName}</td>
                    <td className="border p-3">{ d.newUserEmail}</td>
                    <td className="border p-3">{ d.newUserPassword}</td>

                  </tr>
  
                  
))}

              </tbody>

            </table>


          </div>
        </div>





      </div>
    </>
  )
}

export default AdminUsers