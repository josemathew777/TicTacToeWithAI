import React from 'react'
import Square from './Square'

const GameBoard = ({board, handleClick}) => {
  return (
    <div className='grid grid-cols-3 gap-4 w-[300px] max-w-md '>
        
        {board.map((cell, index) => (
            <Square key={index} value={cell}
            onClick={()=> handleClick(index)}/> 
        ))}
    </div>
  )
}

export default GameBoard