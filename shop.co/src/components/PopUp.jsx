// import React from 'react'

// const PopUp = () => {
//   return (
//     <div className='bg-black text-white py-2'>
//         <div className='flex justify-between w-[90%] text-sm md:text-lg'>
//             <div>
//             </div>

//             <div>
//                 <p>Sign up and get 20% off to your first order. <span className='underline'> Sign Up Now</span> </p>
//             </div>

//             <div>
//                 <span className= "hidden md:block">X</span>
//             </div>
//         </div>    

//     </div>

//     )
// }

// export default PopUp


import React from 'react'

const PopUp = () => {
  return (
    <div className='bg-black text-white py-2'>
      <div className='relative flex items-center justify-center w-[90%] mx-auto text-sm md:text-lg text-center'>
        <p>
          Sign up and get 20% off to your first order.{' '}
          <span className='underline cursor-pointer'>Sign Up Now</span>
        </p>

        <button 
          className='hidden md:block absolute right-0 cursor-pointer'
          aria-label='Close banner'
        >
          X
        </button>
      </div>
    </div>
  )
}

export default PopUp

    
  