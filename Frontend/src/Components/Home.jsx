import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import { useSearchParams } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrollingId, setEnrollingId] = useState(null);
  const [user, setUser] = useState(null);
  const q = (searchParams.get("q") || "").trim().toLowerCase();
  const category = (searchParams.get("category") || "").trim().toLowerCase();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch courses
        const coursesResponse = await axios.get("http://localhost:5000/api/courses");
        setCourses(coursesResponse.data);

        // Check if user is logged in
        try {
          const userResponse = await axios.get("http://localhost:5000/api/auth/me", {
            withCredentials: true
          });
          setUser(userResponse.data);
        } catch (error) {
          setUser(null);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleEnroll = async (courseId) => {
    if (!user) {
      alert("Please login to enroll in courses");
      window.location.href = "/login";
      return;
    }

    if (user.role !== "STUDENT") {
      alert("Only students can enroll in courses");
      return;
    }

    setEnrollingId(courseId);
    try {
      const response = await axios.post(
        `http://localhost:5000/api/courses/${courseId}/enroll`,
        {},
        { withCredentials: true }
      );
      alert("Successfully enrolled in course!");
      // Update course list
      setCourses(courses.map(c => 
        c._id === courseId ? response.data.course : c
      ));
    } catch (error) {
      alert(error.response?.data?.message || "Error enrolling in course");
    } finally {
      setEnrollingId(null);
    }
  };

  return (
    <div className='p-6'>
      <div className='mb-8'>
        <h1 className='font-bold text-5xl mb-2'>Educational Courses</h1>
        <h2>Education related to <span className='text-blue-600 font-bold'>Teaching & Academics</span>, <span className='text-blue-600 font-bold'>Personal development</span></h2>
      </div>

      {loading ? (
        <div className='text-center py-12'>
          <p className='text-lg'>Loading courses...</p>
        </div>
      ) : courses.length === 0 ? (
        <div className='text-center py-12'>
          <p className='text-lg text-gray-500'>No courses available yet.</p>
        </div>
      ) : (
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
          {courses
            .filter((c) => {
              const matchCategory = category ? String(c.category || "").toLowerCase().includes(category) : true;
              if (!matchCategory) return false;
              if (!q) return true;
              const hay = `${c.title || ""} ${c.description || ""} ${c.category || ""}`.toLowerCase();
              return hay.includes(q);
            })
            .map((course) => (
            <div
              key={course._id}
              className='bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition cursor-pointer'
              onClick={() => navigate(`/course/${course._id}`)}
            >
              {course.thumbnailUrl && (
                <img 
                  src={course.thumbnailUrl} 
                  alt={course.title} 
                  className='w-full h-40 object-cover'
                />
              )}
              <div className='p-4'>
                <h3 className='font-bold text-lg mb-2 line-clamp-2'>{course.title}</h3>
                <p className='text-sm text-gray-600 mb-2 line-clamp-2'>{course.description}</p>
                
                <div className='flex justify-between items-center mb-2'>
                  <span className='text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded'>{course.level}</span>
                  <span className='text-xs bg-gray-100 text-gray-800 px-2 py-1 rounded'>{course.language}</span>
                </div>

                <div className='flex justify-between items-center mb-3'>
                  <span className='text-sm text-yellow-500'>
                    {course.averageRating > 0 ? `${course.averageRating.toFixed(1)} ⭐` : 'New'}
                  </span>
                  <span className='text-xs text-gray-600'>{course.totalStudents} students</span>
                </div>

                <div className='flex justify-between items-center'>
                  <span className='font-bold text-lg text-purple-600'>₹{course.price}</span>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEnroll(course._id);
                    }}
                    disabled={enrollingId === course._id}
                    className='bg-purple-600 text-white px-3 py-1 rounded text-sm hover:bg-purple-700 disabled:bg-gray-400'
                  >
                    {enrollingId === course._id ? 'Enrolling...' : 'Enroll'}
                  </button>
                </div>

                <p className='text-xs text-gray-500 mt-2'>by {course.instructor?.firstName} {course.instructor?.lastName}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;