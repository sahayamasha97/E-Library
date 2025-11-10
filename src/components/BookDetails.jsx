import React from 'react'
import { TopBooks } from './TopBooks';
import { useState } from 'react';

function BookDetails() {


  



  return (
      <div className='bg-yellow-500 h-400 p-30' >

      <div className='flex justify-center items-center'>

        
        
        
        
                                    <div className='p-10 bg-gray-200 shadow rounded  ' >
                                        <div key={TopBooks?.id} className='flex justify-center'>
        
                                            <img src={TopBooks?.img} className=''></img>
                                        </div>
                                        <h4 className=' text-xl text-black text-center mt-5'>{TopBooks?.name}</h4>
                                        <h4 className=' text-lg text-black text-bold mt-5 text-gray-700'>Author: {TopBooks?.author}</h4>
        
                                        <h4 className=' text-lg text-black text-gray-700'>Englislh</h4>
        
                                        <div className='flex justify-between '>
                                            <h5 className=' text-lg text-black text-yellow-900 '>{TopBooks?.rate}⭐</h5>
                                            <h5 className=' text-lg text-black text-blue-600'>Free</h5>
                                        </div>
                                    </div>
                               
        
      </div>
        
    </div>
  )
}

export default BookDetails