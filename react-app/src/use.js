import React, { useState } from 'react'

const App = () => {
    const [value, setValue]=useState(99)
    function inc(){
        setValue((value)=>value+1)
    }
    function dec(){
        setValue((value)=>value-1)
    }
    return (
        <div>
            <button onClick={()=>inc()}>+</button>
            <span>{value}</span>
            <button onClick={()=>dec()}>-</button>
        </div>
    )
}

export default App