
import HeroImage3 from '../components/assets/HeroImage3.jpeg'
import Star from '../components/assets/Star.png'

const Hero = () => {
    return(
        <div className='bg-[#F2F0F1]'>

            <div className='md:flex justify-between items-start w-[90%] mx-auto pt-0 pb-4'>
                
                <div className='md:w-[45%] md:pt-27 pt-10'>
                    
                    <h1 className='text-5xl font-extrabold md:text-7xl '>FIND CLOTHES THAT MATCH YOUR STYLE</h1>
                    
                    <p className='mt-6 text-gray-600'>Browse through our diverse range of meticulously crafted garments, designed to 
                            bring out your individuality and cater to your sense of style.</p>
                    
                    <button className='mt-6 block w-full sm:w-52 mx-auto md:mx-0 bg-black text-white py-3.5 px-12 rounded-full font-medium hover:bg-gray-800 transition'>
                        Shop Now
                    </button>

                    <div className='mt-8 md:mt-10 flex flex-wrap justify-center md:justify-start items-center gap-6 md:gap-8'>
                            <div>
                                <h2 className='text-2xl md:text-4xl font-bold text-black'>200+</h2>
                                <p className='text-xs md:text-sm text-gray-600'>International Brands</p>
                            </div>

                            <div className='h-12 w-[1px] bg-gray-300'></div>

                            <div>
                                <h2 className='text-2xl md:text-4xl font-bold text-black'>2,000+</h2>
                                <p className='text-xs md:text-sm text-gray-600'>High-Quality Products</p>
                            </div>

                            <div className='hidden sm:block h-12 w-[1px] bg-gray-300'></div>

                            <div>
                                <h2 className='text-2xl md:text-4xl font-bold text-black'>30,000+</h2>
                                <p className='text-xs md:text-sm text-gray-600'>Happy Customers</p>
                            </div>
                        </div>
                
                </div>


                <div className='md:w-[45%] pt-7'>
                    <img src={Star} alt="Star" className="pointer-events-none absolute right-10 top-190 w-16 h-16 md:right-15 md:top-65 md:w-24 md:h-24 z-10 object-contain"/>
                    <img src={Star} alt="Star" className="pointer-events-none absolute left-10 top-[115%] w-10 h-10 md:left-190 md:top-[420px] md:w-14 md:h-14 z-10 object-contain"/>
                    <img src={HeroImage3} alt="HeroImage3"/> 
                </div>

            </div> 


            <div className='bg-black py-8'>
                    <div className='w-[90%] mx-auto flex flex-wrap justify-center md:justify-between items-center gap-6 text-white'>
                        <span className='text-2xl md:text-4xl font-serif tracking-widest'>VERSACE</span>
                        <span className='text-2xl md:text-4xl font-serif font-bold tracking-tighter'>ZARA</span>
                        <span className='text-2xl md:text-4xl font-serif tracking-wider'>GUCCI</span>
                        <span className='text-2xl md:text-4xl font-serif font-extrabold tracking-wide'>PRADA</span>
                        <span className='text-2xl md:text-4xl font-sans font-light tracking-tight'>Calvin Klein</span>
                    </div>
            </div>

        </div>      
    )
}

export default Hero

