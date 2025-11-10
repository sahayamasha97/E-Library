import React from 'react'

function Input({ place,inputType, value , onChange, inputTypeName}) {
  return (
      <div>
          <input placeholder={place} type={inputType} value={value} onChange={onChange} name={ inputTypeName} className='bg-gray-200  w-80 border border-gray-300 rounded-md px-4 py-1 bg-transparent focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-white' ></input><br></br>

    </div>
  )
}

export default Input