import React, { useEffect, useState } from "react";
import axios from "axios";
import CourseGrid from "./CourseGrid";

function Latest() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/courses/latest")
      .then(res => setCourses(res.data))
      .catch(err => console.error(err));
  }, []);

  return <CourseGrid title="Latest Courses" courses={courses} />;
}

export default Latest;
