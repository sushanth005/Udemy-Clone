import React, { useEffect, useState } from "react";
import axios from "axios";
import ProfileHeader from "../dashboard/ProfileHeader";
import { Link } from "react-router-dom";

export default function StudentOverview() {
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [stats, setStats] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/dashboard/student", {
          withCredentials: true,
        });
        const data = response.data;
        setUser(data.user);
        setCourses(data.courses || []);
        setStats(data.stats || []);
        setAchievements(data.achievements || []);
        setPurchases(data.purchases || []);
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
            <h3 className="text-lg font-bold">My Learning</h3>
            <Link className="text-sm text-purple-700 hover:underline" to="/profile/learning">
              View all
            </Link>
          </div>
          {courses.length === 0 ? (
            <p className="text-gray-500">No courses enrolled yet.</p>
          ) : (
            courses.slice(0, 5).map((course) => (
              <div key={course._id} className="flex justify-between items-center mb-3">
                <div>
                  <h4 className="font-semibold">{course.title}</h4>
                  <p className="text-sm text-gray-500">{course.progress}% complete</p>
                </div>
                <Link
                  to={`/course/${course._id}`}
                  className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700"
                >
                  Continue
                </Link>
              </div>
            ))
          )}
        </div>

        <div className="bg-white shadow p-6 rounded-lg">
          <h3 className="text-lg font-bold mb-4">Quick Stats</h3>
          <div className="grid grid-cols-2 gap-4">
            {stats.length === 0 ? (
              <p className="text-gray-500 col-span-2">No stats yet.</p>
            ) : (
              stats.map((item, idx) => (
                <div key={idx} className="bg-pink-100 p-4 rounded-lg text-center">
                  <h3 className="text-lg font-bold">{item.value}</h3>
                  <p className="text-gray-600">{item.label}</p>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white shadow p-6 rounded-lg">
          <h3 className="text-lg font-bold mb-4">Recent Achievements</h3>
          {achievements.length === 0 ? (
            <p className="text-gray-500">No achievements yet.</p>
          ) : (
            achievements.slice(0, 5).map((ach, idx) => (
              <div key={idx} className="mb-2">
                <h4 className="font-semibold">{ach.title}</h4>
                <p className="text-sm text-gray-500">{ach.description}</p>
              </div>
            ))
          )}
        </div>

        <div className="bg-white shadow p-6 rounded-lg">
          <h3 className="text-lg font-bold mb-4">Purchase History</h3>
          {purchases.length === 0 ? (
            <p className="text-gray-500">No purchases yet.</p>
          ) : (
            purchases.slice(0, 5).map((purchase, idx) => (
              <div key={idx} className="flex justify-between mb-2">
                <div>
                  <h4 className="font-semibold">{purchase.courseName}</h4>
                  <p className="text-sm text-gray-500">Purchased on {purchase.date}</p>
                </div>
                <p className="text-sm font-bold">₹{purchase.amount}</p>
              </div>
            ))
          )}
        </div>

        <div className="bg-white shadow p-6 rounded-lg col-span-2">
          <h3 className="text-lg font-bold mb-4">Recent Notifications</h3>
          {notifications.length === 0 ? (
            <p className="text-gray-500">No notifications yet.</p>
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

