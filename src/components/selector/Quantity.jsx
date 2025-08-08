import { useState } from 'react'

export default function Quantity() {
   
    const [quantity,setQuantity] = useState(0)

    function add(){
        setQuantity(quantity + 1)
    }

    
    function remove(){
        if(quantity>0){
           setQuantity(quantity - 1) 
        }
    }
  


    
  return (
    <div className='quantity-selector'>
        <button onClick={remove} className='less-button'>-</button>
        <p>{quantity}</p>
        <button onClick={add} className='more-button'>+</button>
    </div>
  )
}
