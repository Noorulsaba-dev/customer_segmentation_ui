import React from 'react'

const RightCardContent = (props) => {
    return (
        <div className='absolute top-0 left-0 h-full w-full flex p-5 sm:p-8 flex-col justify-between'>
            <h2 className='bg-white rounded-full flex justify-center items-center w-10 sm:w-12 h-10 sm:h-12 text-lg sm:text-xl font-semibold'>{props.id+1}</h2>
            <div>
                <p className=' text-shadow-2xs text-base sm:text-xl leading-relaxed text-white mb-8 sm:mb-14'>{props.intro}</p>
                <div className='flex justify-between gap-2'>
                    <button style={{backgroundColor: props.color}} className='text-white text-sm sm:text-base font-medium px-5 sm:px-8 py-2 rounded-full'>{props.tag}</button>
                    <button style={{backgroundColor: props.color}} className='text-white px-3 py-2 rounded-full'><i className='ri-arrow-right-line'></i></button>
                </div>
            </div>
        </div>
    )
}

export default RightCardContent
