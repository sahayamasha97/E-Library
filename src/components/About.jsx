import React from 'react'
import profile from '../components/images/profile.jpg'

function About() {
  return (
    <div className='flex justify-center bg-black'>

      <div className='w-[80%]  bg-gray-900 my-20 shadow-lg rounded-md' >

        <div className='grid grid-cols-2'>

          <div className="p-15">

            <h1 className='text-4xl text-yellow-500'>Hey There,</h1><br />
            <h1 className='text-white text-xl'>Share your thoughts, leave reviews, rate books you read,
              connect with similar-minded readers, and help our search engine find the best matching books for you. Food for thought is an important factor for your emotional well-being and living a life you want to live.</h1>

            
            <div className='my-5'>
              <input type='text' placeholder='Email Address' className=' my-1 w-100 border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white' ></input><br></br>
              <textarea type='textarea' placeholder='Your Message' className='my-1 w-100 text-white border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white' ></textarea >
                            <button className='bg-yellow-500 text-black px-4 py-2 rounded my-1'>Send</button>
            </div>

          </div>








          <div className='p-10 '>
            <img src={profile} className='p-3 shadow-lg bg-white rounded  my-10 '></img>
            <p className='my-1 text-2xl text-white text-center'>Rinorish<span className='text-yellow-500 text-lg'> &nbsp; ALA, A ph.D</span></p>
          </div>


        </div>


      </div>



    </div>
  )
}

export default About