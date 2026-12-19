import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount } from './redux/features/counterSlice'

const App = () => {

  const dispatch = useDispatch()
  const count = useSelector((state)=> state.counter.value)
  const [num, setNum] = useState(0)

  return (
    <div>
      <div>
        <h1>{count}</h1>
      <input 
        type="number" 
        onChange={(e)=>{
          setNum(e.target.value);
        }}/>
      </div>
      <div>
        <button onClick={()=>{
        dispatch(increment())
      }}>
        increment
        </button>
      <button onClick={()=>{
        dispatch(decrement())
      }}>
        decrement
        </button>
        
        <button onClick={()=>{
          dispatch(incrementByAmount(Number(num)))
        }}>
          Increment By Amount
        </button>
      </div>
    </div>
  )
}

export default App

