import React, { useState } from "react";
import axios from "axios";

function Upload() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    thumbnail: null,
    lessons: [{ title: "", file: null }],
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleLessonChange = (index, e) => {
    const { name, value, files } = e.target;
    const updatedLessons = [...formData.lessons];
    updatedLessons[index] = {
      ...updatedLessons[index],
      [name]: files ? files[0] : value,
    };
    setFormData((prev) => ({ ...prev, lessons: updatedLessons }));
  };

  const addLesson = () => {
    setFormData((prev) => ({
      ...prev,
      lessons: [...prev.lessons, { title: "", file: null }],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("description", formData.description);
      data.append("price", formData.price);
      data.append("category", formData.category);
      if (formData.thumbnail) data.append("thumbnail", formData.thumbnail);

      formData.lessons.forEach((lesson, index) => {
        data.append(`lessons[${index}][title]`, lesson.title);
        if (lesson.file) {
          data.append("lessons", lesson.file);
        }
      });

      await axios.post("http://localhost:5000/api/courses/create", data, {
        withCredentials: true,
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Course uploaded successfully!");
    } catch (err) {
      alert(err.response?.data?.error || "Error uploading course");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-center mb-6">Upload Course</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            placeholder="Course Title"
            onChange={handleChange}
            required
            className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <input
            type="text"
            name="description"
            placeholder="Course Description"
            onChange={handleChange}
            required
            className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 mt-4"
          />
          <input
            type="number"
            name="price"
            placeholder="Price"
            onChange={handleChange}
            required
            className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 mt-4"
          />
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
            className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 mt-4"
          >
            <option value="">Select Category</option>
            <option value="Development">Development</option>
            <option value="Business">Business</option>
            <option value="Finance & Accounting">Finance & Accounting</option>
            <option value="IT & Software">IT & Software</option>
            <option value="Office Productivity">Office Productivity</option>
            <option value="Personal Development">Personal Development</option>
            <option value="Design">Design</option>
            <option value="Marketing">Marketing</option>
            <option value="Lifestyle">Lifestyle</option>
            <option value="Photography & Video">Photography & Video</option>
            <option value="Health & Fitness">Health & Fitness</option>
            <option value="Music">Music</option>
            <option value="Teaching & Academics">Teaching & Academics</option>
          </select>

          <input
            type="file"
            name="thumbnail"
            onChange={handleChange}
            required
            className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 mt-4"
          />

          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Lessons</h3>
            {formData.lessons.map((lesson, index) => (
              <div key={index} className="mb-4">
                <input
                  type="text"
                  name="title"
                  placeholder={`Lesson ${index + 1} Title`}
                  value={lesson.title}
                  onChange={(e) => handleLessonChange(index, e)}
                  required={index === 0} // ✅ first lesson mandatory
                  className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <input
                  type="file"
                  name="file"
                  onChange={(e) => handleLessonChange(index, e)}
                  required={index === 0} // ✅ first lesson mandatory
                  className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 mt-2"
                />
              </div>
            ))}
            <button
              type="button"
              onClick={addLesson}
              className="bg-gray-200 text-gray-700 px-3 py-1 rounded-md hover:bg-gray-300 transition"
            >
              + Add Lesson
            </button>
          </div>

          <button
            type="submit"
            className="w-full bg-purple-600 text-white py-2 rounded-md font-medium hover:bg-purple-700 transition mt-6"
          >
            Upload Course
          </button>
        </form>
      </div>
    </div>
  );
}

export default Upload;
