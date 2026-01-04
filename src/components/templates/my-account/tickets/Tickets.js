import React from 'react'
import Ticket from './Ticket'


 function Tickets({tickets}) {

  return (
    
       <div className='mt-10'>
        {tickets.map(ticket => (
            <Ticket {...ticket}/>
        ))}</div>
    
  )
}

export default Tickets