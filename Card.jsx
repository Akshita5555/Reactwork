import React from 'react'
import './Card.css'
import product1 from './assets/product1.jpg'
const Card= () =>  {
    return(
        
        <div ClassName='card'>
             <img src={product1} classname='pimg'/>
             <h2>{props.title}</h2>
            <p>{props.des}</p>
            <h5>{props.price}</h5>
            
        </div>
    )

}
export default Card;