import React, { useEffect, useState } from 'react'
import Sidebar from './Sidebar'
import axios from 'axios';

const API="http://localhost:5000/newBooks";
function AddBook() {

    

    const [tasks, setTasks] = useState([]);
    const [task, setTask] = useState(


        {
            id: "",
            bookName: "",
            authorName: "",
            rating: "",
            discription: "",
            img: "",
            isCompleted: false
        

        }
    );

    const clearForm = () => {
        setTask({

id: "",
            bookName: "",
            authorName: "",
            rating: "",
            discription: "",
            img: "",
            isCompleted: false
        

        })
        
    }

    useEffect(() => {
        getTask();
    })

    const getTask=()=>{

        axios.get(API).then((res) => setTasks(res.data));


    }

   
    const handleChange = (e) => {
        
        const { name, value, type, checked } = e.target;
        setTask({ ...task, [name]: type === "checkbox" ? checked : value });

    }

    const handdleImage = (e) => {

        const file = e.target.files[0];
        const reader = new FileReader();

        reader.onloadend = () => {
            
            setTask((task) => ({
    
                ...task, img: reader.result

            }));

            reader.readAsDataUrl(file);
        }
        
    };
    
    const handleSubmit = (e) => {
        e.preventDefault();

        if (task.id) {
            

        }

        else {
            
            const newTask = { ...task };
            delete newTask.id;
            axios.post(API, newTask).then(() => {
                
                alert("book added!");
                clearForm();
                getTask();
            })

        }
    }




   




    return (
        <div >
            <Sidebar />
            <div className='grow ml-16  md:ml-64  bg-yellow-500  '>

            
                <div class=" flex justify-center items-centern p-20">

                    <div className='container bg-white px-20 pb-10 shadow-lg border-black rounded'>
                        <h2 className="text-4xl text-center border-b my-5 p-3 pt-10">Add New Book</h2>

                        <form onSubmit={handleSubmit}>

                            <table className='w-full border-separate border-spacing-y-3 gap-5'>


                                <tbody >
                                    <tr >

                                        <td><label className='text-xl '>Book Name:</label></td>
                                        <td><input type="text" name='bookName' value={task.bookName} onChange={handleChange} className='p-2 border-b w-80'></input></td>

                                    </tr>

                                    <tr >


                                        <td><label className='text-xl'>Author Name:</label></td>
                                        <td><input type="text" name='authorName' value={task.authorName} onChange={handleChange} className='p-2 border-b w-80'></input></td>

                                    </tr>


                                    <tr >


                                        <td><label className='text-xl'>rateing:</label></td>
                                        <td><input type="number" name='rating' value={task.rating} onChange={handleChange} className='p-2 border-b w-80'></input></td>

                                    </tr>

                                    <tr >


                                        <td><label className='text-xl'>Discription:</label></td>
                                        <td><textarea type="text" name='discription' value={task.discription} onChange={handleChange} className='p-2 border-b w-80'></textarea></td>

                                    </tr>


                                    <tr >


                                        <td><label className='text-xl'>Book Image:</label></td>
                                        <td><input type="file" name='img' value={task.img} onChange={handdleImage} className='p-2 border-b w-80'></input></td>

                                    </tr>
                                    <tr>

                                        <td><label className='text-xl'>Book file (PDF):</label></td>
                                        <td><input type="file" className='p-2 border-b w-80'></input></td>

                                    </tr>
                                    <tr >
                                        <input type="checkbox" name='isCompleted' onChange={handleChange} checked={task.isCompleted} className='mr-2 mt-4'></input><lable  className="text-xl text-semibold" >Published work copyrighted</lable> 

                                    </tr>

                                </tbody>


                            </table>

                            <div className='flex justify-center items-center pl-10' >
                                <button className=' px-6 py-2 rounded text-xl bg-yellow-500  text-black mt-10' type='submit'>

                                    { task.id? "Update":"Create"}
                                </button>

                            </div>

                        </form>

                    </div>


                </div>

                

                {/* map */}

                <div className=' pb-40 grid grid-cols-3 '>
                    
                {
                    tasks.length === 0 ? (
                        
                        <p className='text-black text-center text-3xl '>no new books</p>
                    ) :
                        (

                            tasks.map(data=>(

                    <div className='flex justify-center items-center'>           

<div  className='p-10 bg-gray-200 shadow rounded w-80 my-10' >
                                <div key={data.id} className='flex justify-center'>

                                    <img src={data.img} className=''></img>
                                </div>
                                <h4 className=' text-xl text-black text-center mt-5'>{data.bookName}</h4>
                                <h4 className=' text-lg text-black text-bold mt-5 text-gray-700'>Author: {data.authorName}</h4>

                                <h4 className=' text-lg text-black text-gray-700'>English</h4>

                                <div className='flex justify-between '>
                                    <h5 className=' text-lg text-black text-yellow-900 '>{data.rating}⭐</h5>
                                    <h5 className=' text-lg text-black text-blue-600'>Free</h5>
                                </div>
                            </div>

</div>

                                  
                            ))
                        )
}
                
            </div>

                {/* map end */}


            </div>

           

        </div>
    )
}

export default AddBook