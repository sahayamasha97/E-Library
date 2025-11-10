import React from 'react'
import { TopBooks } from './TopBooks';
import UserNavbar from './UserNavbar';



function UserAccount() {

 




    return (


        <>
            
            <UserNavbar />
        <div className='bg-yellow-500  flex justify-center' >

            <div className='py-10'>

                <div className='flex justify-center'>

                    
                </div>

                <div className='p-10'>
                    <p className='text-4xl text-black'> Top Papular Reading Books for you!</p>
                    <p className='text-4xl text-gray-800'> Let's try</p>
                </div>



                {/* Books */}

                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 p-5  '>


                    {
                        TopBooks.map(book => (


                            <div onClick={() => navigate('/book-Details/{book.id}')} className='p-10 bg-gray-200 shadow rounded  ' >
                                <div key={book.id} className='flex justify-center'>

                                    <img src={book.img} className=''></img>
                                </div>
                                <h4 className=' text-xl text-black text-center mt-5'>{book.name}</h4>
                                <h4 className=' text-lg text-black text-bold mt-5 text-gray-700'>Author: {book.author}</h4>

                                <h4 className=' text-lg text-black text-gray-700'>{book.language}</h4>

                                <div className='flex justify-between '>
                                    <h5 className=' text-lg text-black text-yellow-900 '>{book.rate}⭐</h5>
                                    <h5 className=' text-lg text-black text-blue-600'>Free</h5>
                                </div>
                            </div>
                        ))


                    }




                </div>






                </div>
                

        </div>




            


</>
    )
}

export default UserAccount