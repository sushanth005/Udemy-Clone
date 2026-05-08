import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import CourseGrid from "./CourseGrid";

function SearchResults() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("q");

  useEffect(() => {
    if (query) {
      setLoading(true);
      axios
        .get(`http://localhost:5000/api/courses/search?q=${query}`)
        .then((res) => setCourses(res.data))
        .catch((err) => console.error("Search error:", err))
        .finally(() => setLoading(false));
    }
  }, [query]);

  if (loading) {
    return <p className="p-6">Searching for courses...</p>;
  }

  if (!courses.length) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold mb-4">No courses found</h2>
        <p className="text-gray-600">
          We couldn't find any courses matching <span className="font-semibold">"{query}"</span>.
        </p>
      </div>
    );
  }

  return <CourseGrid title={`Search results for "${query}"`} courses={courses} />;
}

export default SearchResults;
