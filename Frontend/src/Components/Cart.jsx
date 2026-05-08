import React, { useContext } from "react";
import { CartContext } from "./CartContext";

function Cart() {
  const { cartItems, removeFromCart } = useContext(CartContext);

  const total = cartItems.reduce((sum, c) => sum + Number(c.price), 0);

  if (!cartItems.length) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold mb-4">Your Cart</h2>
        <p className="text-gray-600">No items in your cart yet.</p>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Your Cart</h2>
      <ul className="space-y-4">
        {cartItems.map((course) => (
          <li key={course._id} className="flex items-center justify-between border p-4 rounded">
            <div className="flex items-center space-x-4">
              <img src={course.thumbnailUrl} alt={course.title} className="w-20 h-20 object-cover rounded" />
              <div>
                <h3 className="font-semibold">{course.title}</h3>
                <p className="text-gray-600">₹{course.price}</p>
              </div>
            </div>
            <button
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              onClick={() => removeFromCart(course._id)}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex justify-between items-center border-t pt-4">
        <h3 className="text-xl font-bold">Total: ₹{total}</h3>
        <button className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700">
          Checkout
        </button>
      </div>
    </div>
  );
}

export default Cart;
