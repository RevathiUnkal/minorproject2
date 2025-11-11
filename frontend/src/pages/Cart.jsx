import React from "react";
import { useCart } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, message } = useCart();
  const navigate = useNavigate();

  const handleQuantityChange = (itemName, newQuantity) => {
    if (newQuantity < 1) return;
    updateQuantity(itemName, newQuantity);
  };

  return (
    <div className="p-6 bg-gradient-to-br from-blue-50 to-purple-100 min-h-screen">
      <h1 className="text-4xl font-bold text-center text-indigo-700 mb-4">Your Cart</h1>
      <p className="text-lg text-center text-gray-700 mb-10">Review and manage your selected medications.</p>

      {message && (
        <div className="mb-4 p-3 bg-green-100 text-green-800 rounded text-center font-semibold">
          {message}
        </div>
      )}

      <div className="bg-white rounded-xl p-6 shadow-lg max-w-4xl mx-auto">
        {cart.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-xl mb-4">Your cart is empty.</p>
            <button
              onClick={() => navigate("/medication")}
              className="bg-indigo-600 text-white py-2 px-6 rounded hover:bg-indigo-700 transition-all"
            >
              Browse Medications
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-4 mb-6">
              {cart.map((item, index) => (
                <div key={index} className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-indigo-600">{item.name}</h3>
                    {item.description && (
                      <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-4">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleQuantityChange(item.name, (item.quantity || 1) - 1)}
                        className="w-8 h-8 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 flex items-center justify-center"
                      >
                        -
                      </button>
                      <span className="w-12 text-center font-medium">{item.quantity || 1}</span>
                      <button
                        onClick={() => handleQuantityChange(item.name, (item.quantity || 1) + 1)}
                        className="w-8 h-8 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-green-600 font-semibold text-lg">
                      ₹ {(item.price * (item.quantity || 1)).toFixed(2)}
                    </span>
                    <button
                      onClick={() => removeFromCart(item.name)}
                      className="text-red-500 hover:text-red-700 font-medium"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t pt-4">
              <div className="flex justify-between items-center text-xl font-bold text-indigo-700 mb-6">
                <span>Total:</span>
                <span>₹ {cart.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0).toFixed(2)}</span>
              </div>

              <div className="flex justify-center gap-4">
                <button
                  onClick={() => navigate("/medication")}
                  className="bg-gray-500 text-white py-3 px-8 rounded-lg hover:bg-gray-600 transition-all"
                >
                  Continue Shopping
                </button>
                <button
                  onClick={() => navigate("/checkout")}
                  className="bg-green-600 text-white py-3 px-8 rounded-lg hover:bg-green-700 transition-all"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
