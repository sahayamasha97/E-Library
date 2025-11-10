import React from 'react'
import background from '../components/images/background.jpg'

function HomePage() {
  return (
      <div >
          <div className="h-1200 bg-gray-900 bg-[url('../components/images/background.jpg')] bg-cover bg-center bg-fixed
" style={{ 
        backgroundImage: `url(${background})`, // Use template literals to embed the imported variable
        height: '650px',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>

         <div className='flex justify-center items-center'>
            
                  <div className='w-200 h-100 m-50 backdrop-blur-lg text-center index-1 drop-shadow-lg z-0 border-gray-500'>
                      
<div className='flex justify-center p-10'>

                                                <div className='text-4xl text-bold text-shadow-lg text-gray-900'> Books have the power to inspire, challenge, and change how we see the world.</div>

</div>
                      <div className='text-2xl text-bold  text-shadow-lg px-10'><span className='text-5xl text-yellow-500 text-shadow-lg'>SunShine</span> &nbsp; helps you to free access to information and resources, promote literacy and lifelong learning</div>

                  </div>
                  
              
              
              </div>  


              
          </div>
          
          

    </div>
  )
}

export default HomePage