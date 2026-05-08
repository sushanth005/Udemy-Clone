import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import CourseGrid from "./CourseGrid";

function CoursesByCategory() {
  const { category } = useParams();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axios.get(`http://localhost:5000/api/courses/category/${category}`)
      .then(res => {
        setCourses(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [category]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-purple-600 border-solid"></div>
        <span className="ml-4 text-gray-600">Loading {category} courses...</span>
      </div>
    );
  }

  if (courses.length === 0) {
    return <p className="text-center text-gray-600">No courses found in {category}.</p>;
  }

  return <CourseGrid title={`${category} Courses`} courses={courses} />;
}

export default CoursesByCategory;
