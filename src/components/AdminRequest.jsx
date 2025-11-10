import React from 'react'
import Sidebar from './Sidebar'

function AdminRequest() {
  return (

    <>
      
       <Sidebar />
      <div className=" grow ml-16  md:ml-64   bg-yellow-500 min-h-screen">

      <h2 className='p-10 text-4xl text-semibold  '>User Request </h2>
      <div className='flex justify-center items-center'>
<div className='bg-white p-8 container mx-20 rounded shadow'>

        <h5 className='font-semibold  p-10'>No request found!</h5>
        

    </div>
      </div>
           




      </div>
      
      </>
  )
}

export default AdminRequest