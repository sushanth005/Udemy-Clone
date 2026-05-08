import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "./Header";
import axios from "axios";

function CoursePage() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentLesson, setCurrentLesson] = useState(0);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/courses/${courseId}`, {
          withCredentials: true
        });
        setCourse(response.data);
      } catch (err) {
        console.error("Error fetching course:", err);
        setError("Failed to load course. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [courseId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading course...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-red-500">{error}</div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Course not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="max-w-6xl mx-auto p-6">
        {/* Course Header */}
        <div className="bg-white shadow-lg rounded-lg overflow-hidden mb-6">
          <img
            src={course.thumbnail || "/placeholder-course.jpg"}
            alt={course.title}
            className="w-full h-64 object-cover"
          />
          <div className="p-6">
            <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
            <p className="text-gray-600 mb-4">{course.description}</p>
            <div className="flex items-center space-x-4 text-sm text-gray-500">
              <span>By {course.instructor?.firstName} {course.instructor?.lastName}</span>
              <span>•</span>
              <span>{course.level}</span>
              <span>•</span>
              <span>{course.language}</span>
              <span>•</span>
              <span>{course.duration} hours</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Lessons Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white shadow-lg rounded-lg p-6">
              <h2 className="text-xl font-bold mb-4">Course Content</h2>
              <div className="space-y-2">
                {course.lessons && course.lessons.length > 0 ? (
                  course.lessons.map((lesson, index) => (
                    <div
                      key={index}
                      onClick={() => setCurrentLesson(index)}
                      className={`p-3 rounded cursor-pointer ${
                        currentLesson === index
                          ? "bg-purple-100 border-l-4 border-purple-500"
                          : "hover:bg-gray-50"
                      }`}
                    >
                      <h3 className="font-medium">{lesson.title}</h3>
                      <p className="text-sm text-gray-500">{lesson.duration} min</p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">No lessons available yet.</p>
                )}
              </div>
            </div>
          </div>

          {/* Lesson Content */}
          <div className="lg:col-span-2">
            <div className="bg-white shadow-lg rounded-lg p-6">
              {course.lessons && course.lessons[currentLesson] ? (
                <div>
                  <h2 className="text-2xl font-bold mb-4">
                    {course.lessons[currentLesson].title}
                  </h2>
                  <div className="aspect-video bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                    <div className="text-gray-500">
                      {course.lessons[currentLesson].videoUrl ? (
                        <video
                          controls
                          className="w-full h-full rounded-lg"
                          src={course.lessons[currentLesson].videoUrl}
                        >
                          Your browser does not support the video tag.
                        </video>
                      ) : (
                        <div className="text-center">
                          <div className="text-4xl mb-2">🎥</div>
                          <p>Video content will be available soon</p>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="prose max-w-none">
                    <p className="text-gray-700">{course.lessons[currentLesson].content}</p>
                  </div>

                  {/* Navigation */}
                  <div className="flex justify-between mt-6">
                    <button
                      onClick={() => setCurrentLesson(Math.max(0, currentLesson - 1))}
                      disabled={currentLesson === 0}
                      className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 disabled:opacity-50"
                    >
                      Previous
                    </button>
                    <button
                      onClick={() => setCurrentLesson(Math.min(course.lessons.length - 1, currentLesson + 1))}
                      disabled={currentLesson === course.lessons.length - 1}
                      className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:opacity-50"
                    >
                      Next
                    </button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-4xl mb-4">📚</div>
                  <h3 className="text-xl font-bold mb-2">Welcome to the course!</h3>
                  <p className="text-gray-600">Select a lesson from the sidebar to begin learning.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CoursePage;