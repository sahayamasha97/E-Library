import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import LoginSignup from './components/LoginSignup.jsx'
import Signup from './components/Signup.jsx'
import UserAccount from './components/UserAccount.jsx'
import BookDetails from './components/BookDetails.jsx'
import AdminDashboard from './components/AdminDashboard.jsx'
import AddBook from './components/AddBook.jsx'
import Sidebar from './components/Sidebar.jsx'
import AdminRequest from './components/AdminRequest.jsx'
import AdminUsers from './components/AdminUsers.jsx'
import AdminTickets from './components/AdminTickets.jsx'
import UserTicket from './components/UserTicket.jsx'



createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter >
      
      <Routes>
        <Route path='/' element={<App />} />
        <Route path='/login-signup' element={<LoginSignup />} />
        <Route path='/create-account' element={<Signup />} />
        <Route path='/my-Account' element={<UserAccount />} />
        <Route path='/book-Details/:id' element={<BookDetails />} />
     
                <Route path='/user-Tickets' element={<UserTicket />} />

                
          <Route path='/Admin-Dashboard' element={ <AdminDashboard />} />

          <Route path='/Add-Book' element={<AddBook />} />         

          <Route path='/Admin-Requests' element={<AdminRequest />} />         
        
                  <Route path='/Admin-signup-users' element={<AdminUsers />} />         

                          <Route path='/Admin-Tickets' element={<AdminTickets />} />         


        
        

      </Routes> 
      

    </BrowserRouter>


    
 
    
    
  </StrictMode>,
)
