import React from 'react';
import cart from '../components/assets/cart.png';
import arrow from '../components/assets/arrow.png';
import profile from '../components/assets/profile.png';
import hamburger from '../components/assets/hamburger.png';
import search from '../components/assets/search.png';


const Nav = () => {
  return (

    <div className='flex justify-between items-center w-[90%] mx-auto py-4'>
        <div className= 'flex gap-4 '>

          <div className='md:hidden w-6 h-6'>
            <img src={hamburger} alt="Hamburger"/>
          </div>
        
          <div className='text-2xl font-extrabold'>
              SHOP.CO
          </div>
 
        </div>


        <div>
            <ul className= 'hidden md:block md:flex gap-4'>
                <li className='md:flex gap-1 items-center'> Shop <img src={arrow} alt="Arrow" className='w-3 h-2'/> </li>
                <li> On Sale</li>
                <li> New Arrivals</li>
                <li> Brands</li>
            </ul>
        </div>
        
        <div className='flex gap-2 items-center border border-gray-300 rounded-3xl px-5 py-2 bg-gray-100'>
            <img src={search} alt="Search" />
            <input type="text" placeholder='Search for products...' className='hidden md:block bg-gray-100'/>
        </div>

        <div className='flex gap-4'>
            <img src={cart} alt="Cart" /> 
            <img src={profile} alt="Profile" />
        </div>

    </div>
  )
}

export default Nav