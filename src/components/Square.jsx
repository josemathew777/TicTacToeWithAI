import React from 'react'
import {motion} from 'framer-motion';

const Square = ({value, onClick}) => {
  return (
    <motion-button
    whileTap={{scale: 0.9}}
    onClick={onClick}
     className='w-16 h-16 flex items-center justify-center bg-[#1E293B] border border-gray-600 text-2xl font-bold cursor-pointer hover:bg-gray-700 transition-colors'>
      
        {value}
    </motion-button>
  )
}

export default Square