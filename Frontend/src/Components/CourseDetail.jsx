import React, { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import { CartContext } from "./CartContext";

function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const { cartItems, addToCart, removeFromCart } = useContext(CartContext);

  const isInCart = cartItems.some((c) => c._id === id);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/courses/${id}`)
      .then(res => setCourse(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!course) return <p className="p-6">Loading course...</p>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <img src={course.thumbnailUrl} alt={course.title} className="w-full h-64 object-cover rounded mb-6" />
      <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
      <p className="text-gray-700 mb-4">{course.description}</p>
      <p className="text-xl font-bold mb-6">₹{course.price}</p>
      <button
        className={`px-6 py-2 rounded ${
          isInCart ? "bg-red-500 text-white hover:bg-red-600" : "bg-purple-600 text-white hover:bg-purple-700"
        }`}
        onClick={() => isInCart ? removeFromCart(course._id) : addToCart(course)}
      >
        {isInCart ? "Remove from Cart" : "Add to Cart"}
      </button>
    </div>
  );
}

export default CourseDetail;
