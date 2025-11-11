import React, { useState, useEffect } from "react";
import axios from "axios";

const MedicationPage = () => {
  const [medicines, setMedicines] = useState([]);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const [orderProcessing, setOrderProcessing] = useState(false);
  const [message, setMessage] = useState("");
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    
    axios.get("http://localhost:5001/api/medicines")
      .then((response) => {
        setMedicines(response.data);
      })
      .catch((error) => console.error("Error fetching medicines", error));
  }, []);

  const handleQuantityChange = (medicineId, quantity) => {
    setQuantities(prev => ({
      ...prev,
      [medicineId]: Math.max(1, parseInt(quantity) || 1)
    }));
  };

  const addToCart = (medicine) => {
    const quantity = quantities[medicine._id] || 1;
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.name === medicine.name);
      if (existingItem) {
        return prevCart.map(item =>
          item.name === medicine.name
            ? { ...item, quantity: (item.quantity || 1) + quantity }
            : item
        );
      } else {
        return [...prevCart, { ...medicine, quantity }];
      }
    });
    setMessage(`${quantity} x ${medicine.name} added to cart!`);
    setTimeout(() => setMessage(""), 3000);
  };

  const handleOrder = async () => {
    if (!user) {
      alert("Please log in to complete your purchase");
      return;
    }

    setOrderProcessing(true);

    try {
      
      const orderData = {
        userId: user.id,
        medicines: cart,
        totalAmount: cart.reduce((acc, med) => acc + med.price, 0),
      };

      await axios.post("http://localhost:5001/api/orders", orderData);
      alert("Order placed successfully!");
      setCart([]); // Clear the cart after the order
    } catch (error) {
      console.error("Error placing order", error);
      alert("Failed to place order. Please try again.");
    } finally {
      setOrderProcessing(false);
    }
  };

  return (
    <div className="p-8 bg-gradient-to-r from-blue-100 to-indigo-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-indigo-700 mb-8">
        24/7 Medication
      </h1>

      {message && (
        <div className="mb-4 p-3 bg-green-100 text-green-800 rounded text-center font-semibold">
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {medicines.map((medicine) => (
          <div key={medicine._id} className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold text-indigo-600">{medicine.name}</h3>
            <p className="text-gray-600">{medicine.description}</p>
            <p className="text-lg font-bold text-green-600">₹ {medicine.price}</p>
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity
              </label>
              <input
                type="number"
                min="1"
                value={quantities[medicine._id] || 1}
                onChange={(e) => handleQuantityChange(medicine._id, e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 mb-3"
                placeholder="1"
              />
            </div>
            <button
              className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
              onClick={() => addToCart(medicine)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 bg-white p-6 rounded-lg shadow-xl">
        <h3 className="text-2xl font-semibold text-indigo-600">Your Cart</h3>
        {cart.length === 0 ? (
          <p className="text-gray-600">No items in your cart</p>
        ) : (
          <div>
            <ul>
              {cart.map((item, index) => (
                <li key={index} className="flex justify-between py-2">
                  <span>{item.name} (x{item.quantity || 1})</span>
                  <span>₹ {(item.price * (item.quantity || 1)).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <p className="font-semibold mt-4">
              Total: ₹ {cart.reduce((acc, item) => acc + (item.price * (item.quantity || 1)), 0).toFixed(2)}
            </p>
            <button
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
              onClick={handleOrder}
              disabled={orderProcessing}
            >
              {orderProcessing ? "Processing..." : "Place Order"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicationPage;
