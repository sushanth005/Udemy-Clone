import React, { useEffect, useState } from "react";
import axios from "axios";
import ProfileHeader from "../dashboard/ProfileHeader";
import { Link } from "react-router-dom";

export default function MentorOverview() {
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [stats, setStats] = useState([]);
  const [earnings, setEarnings] = useState([]);
  const [students, setStudents] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/dashboard/mentor", {
          withCredentials: true,
        });
        const data = response.data;
        setUser(data.user);
        setCourses(data.courses || []);
        setStats(data.stats || []);
        setEarnings(data.earnings || []);
        setStudents(data.students || []);
        setNotifications(data.notifications || []);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setError("Failed to load dashboard data. Please login again.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <div className="text-lg">Loading dashboard...</div>;
  if (error) return <div className="text-red-600">{error}</div>;

  return (
    <>
      <ProfileHeader user={user} />

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white shadow p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">My Courses</h3>
            <Link className="text-sm text-purple-700 hover:underline" to="/profile/courses">
              View all
            </Link>
          </div>
          {courses.length === 0 ? (
            <p className="text-gray-500">No courses created yet.</p>
          ) : (
            courses.slice(0, 5).map((course) => (
              <div key={course._id} className="flex justify-between items-center mb-3">
                <div>
                  <h4 className="font-semibold">{course.title}</h4>
                  <p className="text-sm text-gray-500">
                    {course.totalStudents} students • {course.averageRating} ⭐
                  </p>
                </div>
                <Link
                  to={`/course/${course._id}`}
                  className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700"
                >
                  View
                </Link>
              </div>
            ))
          )}
          <Link
            to="/upload"
            className="mt-4 block text-center bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 w-full"
          >
            Create New Course
          </Link>
        </div>

        <div className="bg-white shadow p-6 rounded-lg">
          <h3 className="text-lg font-bold mb-4">Quick Stats</h3>
          <div className="grid grid-cols-2 gap-4">
            {stats.length === 0 ? (
              <p className="text-gray-500 col-span-2">No stats yet.</p>
            ) : (
              stats.map((item, idx) => (
                <div key={idx} className="bg-blue-100 p-4 rounded-lg text-center">
                  <h3 className="text-lg font-bold">{item.value}</h3>
                  <p className="text-gray-600">{item.label}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white shadow p-6 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">Mentorship Requests</h3>
            <Link className="text-sm text-purple-700 hover:underline" to="/profile/requests">
              Open
            </Link>
          </div>
          <p className="text-gray-500">Manage incoming student requests.</p>
        </div>

        <div className="bg-white shadow p-6 rounded-lg">
          <h3 className="text-lg font-bold mb-4">Earnings Overview</h3>
          {earnings.length === 0 ? (
            <p className="text-gray-500">No earnings yet.</p>
          ) : (
            earnings.map((earning, idx) => (
              <div key={idx} className="mb-2">
                <h4 className="font-semibold">{earning.period}</h4>
                <p className="text-sm text-gray-500">₹{earning.amount} earned</p>
              </div>
            ))
          )}
        </div>

        <div className="bg-white shadow p-6 rounded-lg">
          <h3 className="text-lg font-bold mb-4">Student Analytics</h3>
          {students.length === 0 ? (
            <p className="text-gray-500">No students yet.</p>
          ) : (
            students.slice(0, 6).map((row, idx) => (
              <div key={idx} className="flex justify-between mb-2">
                <div>
                  <h4 className="font-semibold">{row.courseName}</h4>
                  <p className="text-sm text-gray-500">{row.totalStudents} enrolled</p>
                </div>
                <p className="text-sm font-bold">{row.completionRate}% completion</p>
              </div>
            ))
          )}
        </div>

        <div className="bg-white shadow p-6 rounded-lg col-span-2">
          <h3 className="text-lg font-bold mb-4">Recent Activity</h3>
          {notifications.length === 0 ? (
            <p className="text-gray-500">No recent activity.</p>
          ) : (
            notifications.slice(0, 8).map((note, idx) => (
              <div key={idx} className="mb-2">
                <h4 className="font-semibold">{note.title}</h4>
                <p className="text-sm text-gray-500">{note.time}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

