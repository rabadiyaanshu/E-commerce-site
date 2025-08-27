import React, { useContext } from 'react'
import "./CartItems.css"
import { ShopContext } from '../../Context/ShopContext'
import remove_icon from "../../assets/remove.webp"
import { useNavigate } from 'react-router-dom';

function CartItems() {
    const { getTotalcartAmount, all_product, cartItems, removeFromCart } = useContext(ShopContext);
    const navigate = useNavigate();

    const handleCheckout = () => {
        const selectedProduct = all_product.find(product => cartItems[product.id] > 0);
        if (selectedProduct) {
            const quantity = cartItems[selectedProduct.id];
            navigate('/checkout', {
                state: {
                    productToBuy: selectedProduct,
                    quantity: quantity
                }
            });
        } else {
            alert("Cart is empty!");
        }
    };

    return (
        <div className='cartitems'>
            <div className="cartitem-format-main">
                <p>Product</p>
                <p>Title</p>
                <p>Price</p>
                <p>Quantity</p>
                <p>Total</p>
                <p>Remove</p>
            </div>
            <hr />
            {all_product.map((e) => {
    if (cartItems[e.id] > 0) {
        return (
            <div key={e.id}>
                <div className="cartitems-format cartitem-format-main">
                  <img
  src={`http://localhost:5298/${e.imageUrl}`}
  alt={e.name}
  className='carticon-product-icon'
  height="100px"
/>
                    <p>{e.name}</p>
                   <p>₹{e.new_price || e.price}</p>
<button className='cartitems-quantity'>
    {cartItems[e.id]}
</button>
<p>₹{(e.new_price || e.price) * cartItems[e.id]}</p>
                    {/* <p>{e.new_price * cartItems[e.id]}</p> */}
                    <img
                        src={remove_icon}
                        alt="remove"
                        onClick={() => removeFromCart(e.id)}
                        height="20px"
                    />
                </div>
                <hr />
            </div>
        )
    }
    return null;
})}

            <div className="cartitems-down">
                <div className="cartitems-total">
                    <h1>Cart Totals</h1>
                    <div>
                        <div className="cartitems-total-item">
                            <p>SubTotal</p>
                            <p>₹{getTotalcartAmount()}</p>
                        </div>
                        <hr />
                        <div className="cartitems-total-item">
                            <p>Shipping Fee</p>
                            <p>Free</p>
                        </div>
                        <hr />
                        <div className="cartitems-total-item">
                            <p>Total Amount</p>
                            <p>₹{getTotalcartAmount()}</p>
                        </div>
                    </div>
                    <button onClick={handleCheckout}>PROCESS TO CHECKOUT</button>
                </div>
                <div className="cartitems-promocod">
                    <p>If You Have a Promo Cod , Enter It Here</p>
                    <div className="cartitems_promobox">
                        <input type="text" placeholder='Promo Cod' />
                        <button>Submit</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CartItems;
