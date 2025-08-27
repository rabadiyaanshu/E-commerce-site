import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './../Css/Checkout.css';

function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { productToBuy, quantity: initialQty } = location.state || {};

  const [quantity, setQuantity] = useState(initialQty || 1);
  const [customerName, setCustomerName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [pincode, setPincode] = useState("");
  const [phone, setPhone] = useState("");

  useEffect(() => { 
    if (!productToBuy) {
      navigate('/');
    }
  }, [productToBuy, navigate]);


  const price = productToBuy?.new_price || productToBuy?.price || 0;
  const totalAmount = price * quantity;

  const handlePhoneChange = (e) => {
    const value = e.target.value;
    if (/^\d{0,10}$/.test(value)) {
      setPhone(value);
    }
  };

  const handlePincodeChange = (e) => {
    const value = e.target.value;
    if (/^\d{0,8}$/.test(value)) {
      setPincode(value);
    }
  };

  const handlePlaceOrder = async () => {
    if (!customerName || !address || !city || !pincode || !phone) {
      alert("Please fill in all required fields.");
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }

    const orderData = {
      ProductName: productToBuy.name,
      Category: productToBuy.category,
      Price: price,
      Quantity: quantity,
      TotalAmount: totalAmount,
      CustomerName: customerName,
      Address: address,
      City: city,
      Pincode: pincode,
      Phone: phone,
      PaymentMethod: "Cash on Delivery"
    };

    try {
      const response = await fetch('http://localhost:5298/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        alert('Order placed successfully!');
        navigate('/');
      } else {
        alert('Order failed.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Something went wrong.');
    }
  };

  const increaseQty = () => {
    setQuantity((prev) => (prev < 10 ? prev + 1 : prev));
  };

  const decreaseQty = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  return (
    <div className="checkout-page">
      <h1>Please Complete Order</h1>
      <div className="checkout-container">
        <div className="checkout-product-details">
          <h2>Product Info</h2>
          <div className="product-item">
            <img
              src={`http://localhost:5298/${productToBuy.imageUrl}`}
              alt={productToBuy.name}
              className="product-image"
            />

            <div className="product-info">
              <h3>{productToBuy.name}</h3>
              <p>Category: {productToBuy.category}</p>
              <p>Price: ₹{price}</p>

              <div className="quantity-controls">
                <button type="button" onClick={decreaseQty}>−</button>
                <span>{quantity}</span>
                <button type="button" onClick={increaseQty}>+</button>
              </div>

              <p><strong>Total: ₹{totalAmount}</strong></p>
            </div>
          </div>
        </div>

        <div className="checkout-form-section">
          <h2>Shipping Info</h2>
          <form className="shipping-form" onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              placeholder='Full Name'
              required
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
            <input
              type="text"
              placeholder='Address'
              required
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
            <input
              type="text"
              placeholder='City'
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <input
              type="text"
              placeholder='Pin Code'
              required
              value={pincode}
              onChange={handlePincodeChange}
            />
            <input
              type="tel"
              placeholder='Contact No'
              required
              value={phone}
              onChange={handlePhoneChange}
            />
          </form>

          <h2>Payment Method</h2>
          <div className="payment-method">
            <label>
              <input type="radio" name="payment" value="cod" defaultChecked />
              Cash on Delivery
            </label>
          </div>

          <button type="button" onClick={handlePlaceOrder} className="place-order-button">
            Order
          </button>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
  
