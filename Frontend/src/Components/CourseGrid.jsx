import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "./CartContext";

function CourseGrid({ title, courses }) {
  const navigate = useNavigate();
  const { cartItems, addToCart, removeFromCart } = useContext(CartContext);

  const isInCart = (id) => cartItems.some((c) => c._id === id);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {courses.map(course => (
          <div
            key={course._id}
            className="border rounded-lg shadow p-4 cursor-pointer hover:shadow-xl transition"
            onClick={() => navigate(`/course/${course._id}`)}
          >
            <img
              src={course.thumbnailUrl}
              alt={course.title}
              className="w-full h-40 object-cover rounded"
            />
            <h3 className="text-lg font-semibold mt-2">{course.title}</h3>
            <p className="text-sm text-gray-600">{course.description}</p>
            <p className="font-bold mt-2">₹{course.price}</p>
            <button
              className={`mt-3 px-4 py-1 rounded ${
                isInCart(course._id)
                  ? "bg-red-500 text-white hover:bg-red-600"
                  : "bg-purple-600 text-white hover:bg-purple-700"
              }`}
              onClick={(e) => {
                e.stopPropagation(); 
                isInCart(course._id) ? removeFromCart(course._id) : addToCart(course);
              }}
            >
              {isInCart(course._id) ? "Remove from Cart" : "Add to Cart"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CourseGrid;
