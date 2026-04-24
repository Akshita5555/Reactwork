// import react from 'React'
// const book=({name,price,rating})=>{
//     <div>
//         <h1>{name}</h1>
//         <h2>Price:{price}</h2>
//         <h3>Rating:{rating}</h3>
//     </div>for (const element of object) {
        
//     }
// }

import React from 'react'

const Book = ({bname,price,rating}) => {
  return (
    <div>
      <h1>{bname}</h1>
      <h2>{price}</h2> 
      <h2>{rating}:{rating}</h2>
   </div>
  )
}

export default Book
