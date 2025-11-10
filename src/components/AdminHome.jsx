import React from 'react'
import AdminCard from './AdminCard'
import { FaUsers } from "react-icons/fa6";
import { IoBookSharp } from "react-icons/io5";
import { BiTask } from "react-icons/bi";
import axios from 'axios';
import { useState, useEffect } from 'react';




function AdminHome() {


    
    const [user, setUser] = useState([]);
    
  const [tickets, setTickets] = useState([]);
   
  const [book, setBooks] = useState([]);

 useEffect(() => {

    axios.get('http://localhost:5000/newBooks')
      .then(res => setBooks(res.data))
      .catch(err => console.log(err))


  }, []);


  useEffect(() => {

    axios.get('http://localhost:5000/newUser')
      .then(res => setUser(res.data))
      .catch(err => console.log(err))


  }, []);
    
  useEffect(() => {

    axios.get('http://localhost:5000/userTickets')
      .then(res => setTickets(res.data))
      .catch(err => console.log(err))


  }, []);
    
    
    

  
    let totalUser = user.length;
  let ticket = tickets.length;
      let books = book.length;

  console.log(totalUser);
  
    
  return (
      <div className='p-8' >
      <div className='text-2xl'>Dashboard</div>
          
          <div className='grid grid-cols-1 md:grid:cols-3 lg:grid-cols-3 mb-6 gap-5   '>
              <AdminCard icon={<FaUsers />} title="Users" value={ totalUser} />

              <AdminCard icon={<IoBookSharp />} title="Tickets" value={ ticket} />

        <AdminCard icon={<BiTask />} title=" Total Books" value={ books} />

          </div>
          


</div>

)
}

export default AdminHome