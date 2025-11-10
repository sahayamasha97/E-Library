import React from 'react'

function AdminCard({ icon, title, value}) {
  return (
      < div className='bg-black mt-10 text-white p-4 flex shadow items-center space-x-6 gap rounded-lg'>
      
      <div className='text-3xl  text-white '>{icon}</div>
          <div>
              
              <h2 className='text-lg font-semibold'>{title}</h2>
              <p className='text-xl'>{ value}</p>
      </div>
      
      
      
      </div>
  )
}

export default AdminCard