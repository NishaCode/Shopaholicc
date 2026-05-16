import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';

const Checkout = () => {
  const { cartItems, cartTotal } = useCart();
  const [shippingMethod, setShippingMethod] = useState('standard');
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    country: 'United States',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });

  const shippingCost = shippingMethod === 'express' ? 15 : (cartTotal > 150 ? 0 : 5);
  const tax = cartTotal * 0.08; // 8% dummy tax
  const finalTotal = cartTotal + shippingCost + tax;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Dummy submit
    alert('Order placed successfully! This is a demo application.');
  };

  if (cartItems.length === 0) {
    return (
      <div className="pt-32 pb-20 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-serif mb-4">Your cart is empty</h2>
        <Link to="/shop" className="bg-primary text-white px-8 py-3 uppercase tracking-widest text-sm hover:bg-black transition-colors">
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <h1 className="font-serif text-3xl mb-8">Checkout</h1>
        
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left Column - Forms */}
          <div className="lg:w-2/3">
            <form onSubmit={handleSubmit} className="space-y-10">
              
              {/* Contact Information */}
              <div className="bg-white p-8 border border-gray-100 shadow-sm">
                <h2 className="font-serif text-xl mb-6 border-b border-gray-100 pb-4">Contact Information</h2>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email address</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    className="w-full border border-gray-300 p-3 focus:outline-none focus:border-primary transition-colors"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-white p-8 border border-gray-100 shadow-sm">
                <h2 className="font-serif text-xl mb-6 border-b border-gray-100 pb-4">Shipping Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                    <input type="text" name="firstName" required className="w-full border border-gray-300 p-3 focus:outline-none focus:border-primary transition-colors" value={formData.firstName} onChange={handleChange} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                    <input type="text" name="lastName" required className="w-full border border-gray-300 p-3 focus:outline-none focus:border-primary transition-colors" value={formData.lastName} onChange={handleChange} />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                    <input type="text" name="address" required className="w-full border border-gray-300 p-3 focus:outline-none focus:border-primary transition-colors" value={formData.address} onChange={handleChange} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                    <input type="text" name="city" required className="w-full border border-gray-300 p-3 focus:outline-none focus:border-primary transition-colors" value={formData.city} onChange={handleChange} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">ZIP / Postal Code</label>
                    <input type="text" name="zipCode" required className="w-full border border-gray-300 p-3 focus:outline-none focus:border-primary transition-colors" value={formData.zipCode} onChange={handleChange} />
                  </div>
                </div>
              </div>

              {/* Shipping Method */}
              <div className="bg-white p-8 border border-gray-100 shadow-sm">
                <h2 className="font-serif text-xl mb-6 border-b border-gray-100 pb-4">Shipping Method</h2>
                <div className="space-y-4">
                  <label className={`flex items-center justify-between p-4 border cursor-pointer transition-colors ${shippingMethod === 'standard' ? 'border-primary bg-gray-50' : 'border-gray-200'}`}>
                    <div className="flex items-center gap-3">
                      <input type="radio" name="shipping" value="standard" checked={shippingMethod === 'standard'} onChange={() => setShippingMethod('standard')} className="w-4 h-4 text-primary focus:ring-primary accent-primary" />
                      <span>Standard Shipping (3-5 business days)</span>
                    </div>
                    <span className="font-medium">{cartTotal > 150 ? 'Free' : '$5.00'}</span>
                  </label>
                  <label className={`flex items-center justify-between p-4 border cursor-pointer transition-colors ${shippingMethod === 'express' ? 'border-primary bg-gray-50' : 'border-gray-200'}`}>
                    <div className="flex items-center gap-3">
                      <input type="radio" name="shipping" value="express" checked={shippingMethod === 'express'} onChange={() => setShippingMethod('express')} className="w-4 h-4 text-primary focus:ring-primary accent-primary" />
                      <span>Express Shipping (1-2 business days)</span>
                    </div>
                    <span className="font-medium">$15.00</span>
                  </label>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white p-8 border border-gray-100 shadow-sm">
                <div className="flex justify-between items-center mb-6 border-b border-gray-100 pb-4">
                  <h2 className="font-serif text-xl">Payment</h2>
                  <Lock className="w-4 h-4 text-gray-400" />
                </div>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Card Number</label>
                    <input type="text" name="cardNumber" placeholder="0000 0000 0000 0000" className="w-full border border-gray-300 p-3 focus:outline-none focus:border-primary transition-colors" value={formData.cardNumber} onChange={handleChange} />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Expiration Date (MM/YY)</label>
                      <input type="text" name="expiryDate" placeholder="MM/YY" className="w-full border border-gray-300 p-3 focus:outline-none focus:border-primary transition-colors" value={formData.expiryDate} onChange={handleChange} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Security Code (CVV)</label>
                      <input type="text" name="cvv" placeholder="123" className="w-full border border-gray-300 p-3 focus:outline-none focus:border-primary transition-colors" value={formData.cvv} onChange={handleChange} />
                    </div>
                  </div>
                </div>
              </div>

              <button type="submit" className="w-full bg-primary text-white py-4 font-medium tracking-widest uppercase hover:bg-black transition-colors text-lg">
                Pay ${finalTotal.toFixed(2)}
              </button>
            </form>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white p-8 border border-gray-100 shadow-sm sticky top-24">
              <h2 className="font-serif text-xl mb-6 border-b border-gray-100 pb-4">Order Summary</h2>
              
              <div className="space-y-4 mb-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                {cartItems.map((item, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-16 h-20 bg-gray-100 flex-shrink-0 relative">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      <span className="absolute -top-2 -right-2 bg-gray-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                      <p className="text-xs text-gray-500 mt-1">{item.selectedColor} / {item.selectedSize}</p>
                      <p className="text-sm mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-medium">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Shipping</span>
                  <span className="font-medium">{shippingCost === 0 ? 'Free' : `$${shippingCost.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Estimated Taxes</span>
                  <span className="font-medium">${tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t border-gray-200 mt-6 pt-6 flex justify-between items-center text-lg">
                <span className="font-serif">Total</span>
                <span className="font-medium">${finalTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
