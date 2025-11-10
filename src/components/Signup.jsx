import React from 'react'
import signup from './images/signup-bg.jpg'
import Input from './input'
import { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from "react-router-dom"
import Navbar from './Navbar'

let userid = 0;


function Signup() {


    const [formData, setFormData] = useState({

        
        newUserName: '',
        newUserEmail: '',
        newUserPassword: '',
        

    });

    
     






    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });

    };


    const [errors, setErrors] = useState({});
    const [valid, setValid] = useState(true);
    const navigate = useNavigate()



    

    const submitSignup = (e) => {
        e.preventDefault();

       



        let isvalid = true;
        let validationErrors = {};

        if (formData.newUserName === "" || formData.newUserName === null) {
            isvalid = false;
            validationErrors.nName = "Your Name us required";

        }

        if (formData.newUserEmail === "" || formData.newUserEmail === "null") {
            isvalid = false;
            validationErrors.eEmail = "Email is required"
        }

        if (formData.newUserPassword === "" || formData.newUserPassword === "null") {
            isvalid = false;
            validationErrors.pPassword = "Pasword is required"
        }

        setErrors(validationErrors)
        setValid(isvalid)

        if (Object.keys(validationErrors).length === 0) {
            axios.post('http://localhost:5000/newUser', formData)

                .then(result => 
                
                {
                    alert("Registed Successfuly");
                    navigate('/my-Account')

                    }
            )
            .catch(err=> console.log(err))

        }



    }

    return (

        <>

        <div>
              <Navbar />
              </div>
        <div className='flex justify-center h-180  size-full py-50 ' style={{
            backgroundImage: `url(${signup})`, // Use template literals to embed the imported variable
            backgroundRepeat: 'no-repeat',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
        }}>




            <div className='grid grid-cols-2 w-260 h-98  rounded-lg p-2'>

                <div className='  shadow   rounded-lg backdrop-blur-xl bg-black ' >
                    <div className='text-bold text-4xl text-white text-center mt-10'>Create Account</div>


                    <div className='px-13  py-5 ' >
                        <form onSubmit={submitSignup}>
                            <div className='my-2 flex justify-center items-center'>
                                <Input place="Your Name" inputType="text" inputTypeName="newUserName" value={formData.newUserName} onChange={handleChange} />
                            </div>
                            {
                                valid ? <></> : <div className='text-red-400 pl-11'>{errors.nName}</div>
                            }

                            <div className=' mt-2 flex justify-center items-center'>
                                <Input place="Valid Email Address" inputType="email" inputTypeName="newUserEmail" value={formData.newUserEmail} onChange={handleChange} />
                            </div>
                            {
                                valid ? <></> : <div className='text-red-400 pl-11 '>{errors.eEmail}</div>

                            }

                            <div className='my-2 flex justify-center items-center'>
                                <Input place="Password" inputType="password" inputTypeName="newUserPassword" value={formData.newUserPassword} onChange={handleChange} />
                            </div>

                            {
                                valid ? <></> : <div className='text-red-400 pl-11 '>{errors.pPassword}</div>

                            }


                            <div className='my-2 flex justify-center items-center gap-17'>
                                <button className='px-10 rounded text-center bg-yellow-500 text-black py-3' type='submit' >Signup</button>
                                <h4 className='text-sm text-sky-600'><a href='#'>Terms & Conditions</a></h4>

                            </div>


                        </form >
                    </div>


                </div>



                <div ></div>


            </div>



            </div>
            </>
    )
}

export default Signup