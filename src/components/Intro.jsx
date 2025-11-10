import React from 'react'
import science from '../components/images/science.jpg'
import history from '../components/images/history.jpg'
import motive from '../components/images/motivational.jpg'

function Intro() {
    return (

        <>
            <div className='bg-gray-900  flex justify-center'>

                <div className='p-20 '>

                    <div className='bg-white shadow-lg rounded p-8  '>

                        <div className='text-2xl text-yellow-500 text-bold text-center'>Why SunShine?</div>
                        <h4 className='text-xl text-bold  text-center p-5'>We offer Absolute free copies of books and journals. You can't find this offer anywhere!</h4>
                    </div>

                </div>

            </div>




            <div className='bg-gray-900 pb-20 '>


                <div className='flex justify-around'>


                    <div className='bg-white shadow-lg w-100 h-90 rounded '>
                        <div className='flex justify-center items-center border-bottom p-5'>
                            <img src={science} className='w-80 h-50'></img>
                        </div>
                        <h4 className='text-black text-2xl text-bold text-center '>Science Fiction Books</h4>
                        <div className='flex justify-center my-4'>
                            <button className='bg-black text-white p-2 rounded'>Learn More</button>
                        </div>

                    </div>

                    <div className='bg-white shadow-lg w-100 h-90  rounded'>
                        <div className='flex justify-center items-center border-bottom p-5'>
                            <img src={history} className='w-80 h-50'></img>
                        </div>
                        <h4 className='text-black text-2xl text-bold text-center '>Historical Fiction Books</h4>
                         <div className='flex justify-center my-4'>
                            <button className='bg-black text-white p-2 rounded'>Learn More</button>
                        </div>

                    </div>


                    <div className='bg-white shadow-lg w-100 h-90  rounded'>
                        <div className='flex justify-center items-center border-bottom p-5'>
                            <img src={motive} className='w-60 h-50'></img>
                        </div>
                        <h4 className='text-black text-2xl text-bold text-center '>Motivational Books</h4>
                         <div className='flex justify-center my-4'>
                            <button className='bg-black text-white p-2 rounded'>Learn More</button>
                        </div>

                    </div>

                </div>


            </div>




        </>
    )
}

export default Intro