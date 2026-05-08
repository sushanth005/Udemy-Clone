import { useEffect, useState } from "react";

function MyLearning() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    // get courses from localStorage
    const data = JSON.parse(localStorage.getItem("courses")) || [];
    setCourses(data);
  }, []);

  return (
    <div className="bg-white p-5 rounded-2xl shadow-md">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-semibold text-lg">My Learning</h3>
        <button className="text-purple-600 text-sm">View all</button>
      </div>

      {/* Courses List */}
      {courses.length === 0 ? (
        <p className="text-gray-400">No courses yet</p>
      ) : (
        <div className="space-y-5">
          {courses.map((course, index) => (
            <div key={index} className="flex items-center gap-4">
              
              {/* Course Image */}
              <img
                src={course.image}
                alt="course"
                className="w-14 h-14 rounded-lg"
              />

              {/* Course Info */}
              <div className="flex-1">
                <p className="font-medium">{course.name}</p>

                {/* Progress Bar */}
                <div className="w-full bg-gray-200 h-2 rounded mt-1">
                  <div
                    className="bg-purple-500 h-2 rounded"
                    style={{ width: `${course.progress}%` }}
                  ></div>
                </div>

                <p className="text-xs text-gray-400 mt-1">
                  {course.progress}% completed
                </p>
              </div>

              {/* Continue Button */}
              <button className="border px-3 py-1 rounded-lg text-purple-600 hover:bg-purple-50">
                Continue
              </button>

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyLearning;