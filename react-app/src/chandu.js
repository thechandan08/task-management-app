import React from 'react'
import './chandu.css'

const chandu = (props) => {
    return (
        <div>
        <div className='h'>{props.name}</div>
        <div className='h'>{props.num}</div>
     </div>
    )
}
export default chandu
