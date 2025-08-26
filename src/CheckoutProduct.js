import React from 'react'
import "./CheckoutProduct.css"
import {useStateValue} from "./StateProvider"

function CheckoutProduct({id,image,title,price,rating}) {
  const [{basket}, dispatch] = useStateValue();

  const removefrombasket=()=>{
    dispatch({
      type:"REMOVE_FROM_BASKET",
      id:id,
    });
  };
return (
    <div className="checkoutProduct">
        <img className="checkoutProduct__image" src={image} alt="" />

        <div className="checkoutProduct__info"/>
            
            <p className="checkoutProduct__price">
                <small>$</small>
                <strong>{price}</strong>
            </p>
            <div className="checkoutProduct__rating">
                {Array(rating)
                .fill()
                .map((_, i) => (
                    <p>⭐</p>
                ))}
            </div>
            <button onClick={removefrombasket} className='checkout__removebt'>
              Remove from Basket
              </button>
    
      
    </div>
  )
}


export default CheckoutProduct
