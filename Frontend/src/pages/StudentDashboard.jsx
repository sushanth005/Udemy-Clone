import React, { useState, useEffect } from "react";
import Header from "../Components/Header";
import Sidebar from "../dashboard/Sidebar";
import ProfileHeader from "../dashboard/ProfileHeader";
import ContactSupport from "../Components/ContactSupport";
import axios from "axios";

function StudentDashboard() {
  const [user, setUser] = useState(null);
  const [courses, setCourses] = useState([]);
  const [stats, setStats] = useState([]);
  const [achievements, setAchievements] = useState([]);
  const [purchases, setPurchases] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showSupport, setShowSupport] = useState(false);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/dashboard/student", {
          withCredentials: true
        });

        const data = response.data;
        setUser(data.user);
        setCourses(data.courses);
        setStats(data.stats);
        setAchievements(data.achievements);
        setPurchases(data.purchases);
        setNotifications(data.notifications);
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setError("Failed to load dashboard data. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Header */}
      <Header />

      {/* Body */}
      <div className="flex flex-1">
        <Sidebar onSupportClick={() => setShowSupport(true)} />

        <div className="flex-1 p-6 bg-gray-50">
          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-lg">Loading dashboard...</div>
            </div>
          ) : error ? (
            <div className="flex justify-center items-center h-64">
              <div className="text-red-500 text-lg">{error}</div>
            </div>
          ) : (
            <>
              <ProfileHeader user={user} />

              {/* Grid Layout */}
              <div className="grid grid-cols-2 gap-6 mt-6">
                {/* My Learning */}
                <div className="bg-white shadow p-6 rounded-lg">
                  <h3 className="text-lg font-bold mb-4">My Learning</h3>
                  {courses.length === 0 ? (
                    <p className="text-gray-500">No courses enrolled yet.</p>
                  ) : (
                    courses.map((course, idx) => (
                      <div key={course._id || idx} className="flex justify-between items-center mb-3">
                        <div>
                          <h4 className="font-semibold">{course.title}</h4>
                          <p className="text-sm text-gray-500">
                            {course.progress}% complete • Last accessed {new Date(course.lastAccessed).toLocaleDateString()}
                          </p>
                        </div>
                        <button 
                          onClick={() => {
                            alert(`Opening course: ${course.title}`);
                            // In a real app, this would navigate to the course page
                          }}
                          className="bg-purple-600 text-white px-3 py-1 rounded hover:bg-purple-700"
                        >
                          Continue
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {/* Quick Stats */}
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

                {/* Achievements */}
                <div className="bg-white shadow p-6 rounded-lg">
                  <h3 className="text-lg font-bold mb-4">Recent Achievements</h3>
                  {achievements.length === 0 ? (
                    <p className="text-gray-500">No achievements yet.</p>
                  ) : (
                    achievements.map((ach, idx) => (
                      <div key={idx} className="mb-2">
                        <h4 className="font-semibold">{ach.title}</h4>
                        <p className="text-sm text-gray-500">{ach.description}</p>
                      </div>
                    ))
                  )}
                </div>

                {/* Purchase History */}
                <div className="bg-white shadow p-6 rounded-lg">
                  <h3 className="text-lg font-bold mb-4">Purchase History</h3>
                  {purchases.length === 0 ? (
                    <p className="text-gray-500">No purchases yet.</p>
                  ) : (
                    purchases.map((purchase, idx) => (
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

                {/* Notifications */}
                <div className="bg-white shadow p-6 rounded-lg col-span-2">
                  <h3 className="text-lg font-bold mb-4">Recent Notifications</h3>
                  {notifications.length === 0 ? (
                    <p className="text-gray-500">No notifications yet.</p>
                  ) : (
                    notifications.map((note, idx) => (
                      <div key={idx} className="mb-2">
                        <h4 className="font-semibold">{note.title}</h4>
                        <p className="text-sm text-gray-500">{note.time}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Help Section */}
              <div className="mt-6 bg-white shadow p-6 rounded-lg">
                <h3 className="text-lg font-bold mb-2">Need help?</h3>
                <p className="text-gray-500 mb-4">Our support team is here to help you.</p>
                <button 
                  onClick={() => setShowSupport(true)}
                  className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
                >
                  Contact Support
                </button>
              </div>

              {showSupport && <ContactSupport onClose={() => setShowSupport(false)} />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default StudentDashboard;