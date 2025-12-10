import React from 'react'

function Card({title,price,cliked}) {
  return (
    <div>
       <h3>{title}</h3>
       <p>{price}</p>
       <button onClick={cliked}>Add</button>
    </div>


  )
}

export default Card
