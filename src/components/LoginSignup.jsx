import React from 'react'
import Input from './input'
import login from '../components/images/login.jpg'
import { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from "react-router-dom"
import Navbar from './Navbar';






function LoginSignup() {

  const [formData, setFormData] = useState({
  
          uEmail: '',
          uPassword: '',
  
      });


       const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

  };


  const [errors, setErrors] = useState({});
  const [valid, setValid] = useState(true);
  
      const navigate = useNavigate()
  

  const  submitLogin= (e) => {
    e.preventDefault();
    
    let isvalid = true;
        let validationErrors = {};

        if (formData.uEmail === "" || formData.uEmail === "null") {
            isvalid = false;
            validationErrors.errEmail = "Email is required"
        }

        if (formData.uPassword === "" || formData.uPassword === "null") {
            isvalid = false;
            validationErrors.errPassword = "Pasword is required"
        }


    axios.get('http://localhost:5000/newUser')
      .then(result => {
        result.data.map(user => {
          if (user.newUserEmail === formData.uEmail) {
        
            if (user.newUserPassword === formData.uPassword) {
              alert("successfuly Login");
              navigate('/my-Account')

              
            }

            else {
              
              isvalid = false;
              validationErrors.errPassword = "Wrong Password";
          }
          }
          
          else if (formData.uEmail !== "") {
            isvalid = false;
            validationErrors.errEmail = "Wrong Email";
          }

        })
        
        setErrors(validationErrors)
        setValid(isvalid)

    })

    .catch(err=> console.log(err))

  }
  




  return (

    <>
      
      <div>
      <Navbar />
      </div>
    
    <div className='flex bg-gray-100 justify-center items-center h-200  size-full py-50  ' style={{ 
            backgroundImage: `url(${login})`, // Use template literals to embed the imported variable
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
    
   
    >

      <div className='grid grid-cols-2 w-260 h-100  rounded-lg p-2'>

        <div className='  shadow   rounded-lg backdrop-blur-xl bg-black ' >
          <div className='text-bold text-4xl text-white text-center mt-10'>Login</div>
          

          <div className='px-13  py-5 ' >
            <form onSubmit={submitLogin} >

              <div className='my-3 flex justify-center items-center'>
                <Input place="Email Address" inputTypeName="uEmail" value={formData.uEmail} onChange={handleChange}  />
              </div>

              {
                                valid ? <></> : <div className='text-red-400 pl-11 '>{errors.errEmail}</div>

                            }
              

              <div className='my-3 flex justify-center items-center'>
                <Input place="Password" inputTypeName="uPassword" value={formData.uPassword} onChange={handleChange} />
              </div>

            {
                                valid ? <></> : <div className='text-red-400 pl-11 '>{errors.errPassword}</div>

                            }
              
              
              <div className=' flex justify-center items-center gap-10'>
                <button className='px-10 rounded text-center bg-yellow-500 text-black py-3' type='submit'>Login</button>
                <h4 className='text-xl text-yellow-500'>forget Password?</h4>

              </div>


            </form>
          </div>
          

        </div>

        {/* image-2 */}

        <div ></div>


      </div>


      </div>
      </>
    
  )
}

export default LoginSignup