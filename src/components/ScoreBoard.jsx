import React from 'react'

const ScoreBoard = ({score}) => {
  return (
    <div className='flex justify-between w-[300px] max-w-md  rounded-lg mb-6 font-semibold'>
        <div className='text-[#38BDF8]'>You (X) : {score.X}</div>
        <div className='text-[#F47286]'>AI (O) : {score.O}</div>
    </div>
  )
}

export default ScoreBoard