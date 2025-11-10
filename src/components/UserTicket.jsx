import React, { useEffect, useState } from 'react'
import UserNavbar from './UserNavbar'
import axios from 'axios';

const API="http://localhost:5000/userTickets"

function UserTicket() {

  const [ticket, setTicket] = useState(

    {
      subject:"",
      message: "",
      image:""
    }
    
  );

  const fetchTickets = async()=> {
    
    const res = await axios.get(API);
    setTickets(res.data);

  }

  useEffect(() => {
    fetchTickets();
  })

  const [tickets, setTickets] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTicket((prev) => ({...prev, [name]:value}))

  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onloadend = () => {
      setTicket((prev) => ({ ...prev, image: reader.result }));
    };

    reader.readAsDataURL(file);
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post(API, ticket);

    setTicket({
      subject: "",
      message: "",
      image:""
    })

    
    alert("Ticket Generated!");
    clearForm();
  }

  const clearForm = () => {
    setTicket({
      subject: "",
      message: "",
      image:""
    })

  }


  return (
      <div>
          
          <UserNavbar />
          
          <div className='bg-yellow-200 h-screen'>
  
<h1 className='text-center text-4xl pt-6'>
            Tickets
        </h1>
        
        <p className='text-xl text-center mt-5 text-gray-800'>Your issue will be solved with in 24 hours</p>

        <div className='flex justify-center bg-yellow-200 '>
        
          
          <form className='bg-gray-900 p-10 w-200 h-100 rounded shadow-black mt-10 mx-5' onSubmit={handleSubmit}>

            <table className='w-full border-separate border-spacing-y-3 gap-5'>
              <tr className=''>
                <td><lable  className=" text-white text-2xl text-semibold px-10">Subject</lable></td>
                <td><input name='subject' value={ticket.subject} onChange={handleChange} type='text' className=' text-white w-full  text-lg border border-white p-2' ></input></td>
              </tr>

              <tr >
                <td>
                  <lable className="text-white text-2xl text-semibold px-10">Message</lable>
                </td>
                <td>
                  <textarea name='message' value={ticket.message} onChange={handleChange} className=' text-white w-full h-20 border border-white p-5'></textarea>
                </td>

              </tr>
              <tr>
                <td>
                  <lable className="text-white text-2xl text-semibold px-10">Image (optional)</lable>
                </td>

                <td>
                  <td><input onChange={handleImageUpload} type='file'  className='w-full  text-lg border border-white text-white p-2.M' ></input></td>
                </td>
                </tr>


</table>
<div className='flex justify-center items-center'>
                  <button type='submit' className='p-3 text-black text-lg rounded font-semibold  bg-yellow-500 mt-5'>Rise Ticket</button>
           </div>



          </form>



          <div className="px-20 py-6">

            { 
tickets.length ===0 ?(

  <h4 className=' bg-yellow-500 p-5 text-3xl mt-20 text-black text-semibold'> No Tickets Yet!</h4>
              ) : (
                  
                  tickets.map((tic)=>(

<div className="bg-yellow-500 p-5 my-5 border-b shadow-b">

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
  )
}

export default UserTicket