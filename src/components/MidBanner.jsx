import React from 'react'

const MidBanner = () => {
  return (
    <div className='bg-gray-100 md:py-24'>
        <div className='relative max-w-7xl max-auto md:rounded-2xl pt-28 bg-cover bg-cover bg-center h-[550px] 
        md:h-[600px]' style={
            {backgroundImage:`url(${banner})`,
            backgroundPosition : 'center',
            backgroundAttachment:'fixed'
        }
        }>
            <div className='absolute inset-0 bg-black/60 md:rounded-2xl bg-opacity-50 flex
            items-center justify-center'>
                <h1 className='text-3xl md:text-white-5xl lg:text-6xl font-bold mb-4'>Newt-Gen Electronicd at your Fingertrips</h1>
                <p className='text-lg md:text-xl  mb-6'>Discover the latest tech innovations with unbeatable prices and free shipping on all orders</p>
            </div>
            <button className='bg-red-500 hover:bg-600 text-white font-semibold py-2 px-4 md:py-3 md:px-6'>
                Shop Now
            </button>

        </div>
      
    </div>
  )
}

export default MidBanner
