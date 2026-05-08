import React, { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";

export default function CourseDetails() {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const [courseRes, meRes] = await Promise.all([
          axios.get(`http://localhost:5000/api/courses/${courseId}`),
          axios
            .get("http://localhost:5000/api/auth/me", { withCredentials: true })
            .catch(() => null),
        ]);
        setCourse(courseRes.data);
        setUser(meRes?.data || null);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || "Failed to load course.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [courseId]);

  const enroll = async () => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (user.role !== "STUDENT") {
      alert("Only students can enroll in courses");
      return;
    }
    setEnrolling(true);
    try {
      await axios.post(`http://localhost:5000/api/courses/${courseId}/enroll`, {}, { withCredentials: true });
      alert("Successfully enrolled!");
    } catch (err) {
      alert(err.response?.data?.message || "Failed to enroll");
    } finally {
      setEnrolling(false);
    }
  };

  if (loading) return <div className="p-6">Loading course...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;
  if (!course) return <div className="p-6">Course not found.</div>;

  return (
    <div className="p-6">
      <div className="mb-4">
        <Link to="/" className="text-sm text-purple-700 hover:underline">
          ← Back to courses
        </Link>
      </div>

      <div className="bg-white shadow rounded-lg overflow-hidden">
        {course.thumbnailUrl && (
          <img src={course.thumbnailUrl} alt={course.title} className="w-full h-56 object-cover" />
        )}
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold">{course.title}</h1>
              <p className="text-gray-700 mt-2">{course.description}</p>
              <div className="mt-3 text-sm text-gray-600">
                by {course.instructor?.firstName} {course.instructor?.lastName}
              </div>
              <div className="mt-2 flex gap-2 text-xs">
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">{course.level}</span>
                <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded">{course.language}</span>
                <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded">
                  {course.averageRating > 0 ? `${course.averageRating.toFixed(1)} ⭐` : "New"}
                </span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-purple-700">₹{course.price}</div>
              <button
                onClick={enroll}
                disabled={enrolling}
                className="mt-3 bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 disabled:bg-gray-400"
              >
                {enrolling ? "Enrolling..." : "Enroll"}
              </button>
            </div>
          </div>

          {(course.lessons || []).length > 0 && (
            <div className="mt-6">
              <h2 className="text-lg font-bold mb-2">Lessons</h2>
              <div className="space-y-2">
                {course.lessons
                  .slice()
                  .sort((a, b) => (a.order || 0) - (b.order || 0))
                  .map((l) => (
                    <div key={l._id || `${l.order}-${l.title}`} className="border rounded p-3">
                      <div className="font-semibold">
                        {l.order ? `${l.order}. ` : ""}{l.title}
                      </div>
                      {l.contentUrl && (
                        <a
                          href={l.contentUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm text-purple-700 hover:underline"
                        >
                          Open content
                        </a>
                      )}
                    </div>
                  ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

