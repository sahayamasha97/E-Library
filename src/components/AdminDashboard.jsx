import React from 'react'
import Sidebar from './Sidebar'
import AdminHome from './AdminHome'
import AdminNavbar from '../../AdminNavbar'




function AdminDashboard() {
  return (


    <div>


      <div className='flex bg-yellow-500'>
      <Sidebar />  
      <div className='grow ml-16  md:ml-64 h-full lg:h-screen '>
      <AdminNavbar />

        <div>
          <AdminHome />
        </div>
      </div>

      <div> 
          </div>

  
          
    </div>

</div>

  
  
  )
}

export default AdminDashboard