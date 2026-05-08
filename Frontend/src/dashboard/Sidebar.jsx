import React, { useState, useEffect } from "react";
import {
  UserIcon,
  BookOpenIcon,
  UsersIcon,
  CreditCardIcon,
  AcademicCapIcon,
  BellIcon,
  Cog6ToothIcon,
  LifebuoyIcon,
  ArrowRightOnRectangleIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  PlusCircleIcon,
} from "@heroicons/react/24/outline";
import axios from "axios";
import { NavLink } from "react-router-dom";

function Sidebar({ onSupportClick }) {
  const [userRole, setUserRole] = useState(null);

  useEffect(() => {
    const fetchUserRole = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/auth/me", {
          withCredentials: true
        });
        setUserRole(response.data.role);
      } catch (error) {
        console.error("Error fetching user role:", error);
      }
    };

    fetchUserRole();
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/logout", {}, { withCredentials: true });
      window.location.href = "/";
    } catch (error) {
      console.error("Error logging out:", error);
      window.location.href = "/";
    }
  };

  const studentMenuItems = [
    { label: "Overview", icon: <UserIcon className="h-5 w-5" />, to: "/profile/student" },
    { label: "Browse Mentors", icon: <UsersIcon className="h-5 w-5" />, to: "/profile/mentors" },
    { label: "My Requests", icon: <UserGroupIcon className="h-5 w-5" />, to: "/profile/student-requests" },
    { label: "My Learning", icon: <BookOpenIcon className="h-5 w-5" />, to: "/profile/learning" },
    { label: "Purchase History", icon: <CreditCardIcon className="h-5 w-5" />, to: "/profile/purchases" },
    { label: "Certificates", icon: <AcademicCapIcon className="h-5 w-5" />, to: "/profile/certificates" },
    { label: "Notifications", icon: <BellIcon className="h-5 w-5" />, to: "/profile/notifications" },
    { label: "Settings", icon: <Cog6ToothIcon className="h-5 w-5" />, to: "/profile/settings" },
    { label: "Help & Support", icon: <LifebuoyIcon className="h-5 w-5" />, action: onSupportClick },
    { label: "Logout", icon: <ArrowRightOnRectangleIcon className="h-5 w-5" />, action: handleLogout },
  ];

  const mentorMenuItems = [
    { label: "Overview", icon: <UserIcon className="h-5 w-5" />, to: "/profile/mentor" },
    { label: "My Courses", icon: <BookOpenIcon className="h-5 w-5" />, to: "/profile/courses" },
    { label: "Create Course", icon: <PlusCircleIcon className="h-5 w-5" />, action: () => (window.location.href = "/upload") },
    { label: "Mentorship Requests", icon: <UserGroupIcon className="h-5 w-5" />, to: "/profile/requests" },
    { label: "Earnings", icon: <CurrencyDollarIcon className="h-5 w-5" />, to: "/profile/earnings" },
    { label: "Students", icon: <UserGroupIcon className="h-5 w-5" />, to: "/profile/students" },
    { label: "Analytics", icon: <ChartBarIcon className="h-5 w-5" />, to: "/profile/analytics" },
    { label: "Notifications", icon: <BellIcon className="h-5 w-5" />, to: "/profile/notifications" },
    { label: "Settings", icon: <Cog6ToothIcon className="h-5 w-5" />, to: "/profile/settings" },
    { label: "Help & Support", icon: <LifebuoyIcon className="h-5 w-5" />, action: onSupportClick },
    { label: "Logout", icon: <ArrowRightOnRectangleIcon className="h-5 w-5" />, action: handleLogout },
  ];

  const menuItems = userRole === "MENTOR" ? mentorMenuItems : studentMenuItems;

  return (
    <div className="bg-gray-900 text-gray-200 w-64 min-h-screen p-6">
      <h1 className="text-white text-2xl font-bold mb-8">Udemy Clone</h1>
      <ul className="space-y-4">
        {menuItems.map((item, idx) => (
          <li key={idx}>
            {item.to ? (
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  [
                    "flex items-center space-x-3 cursor-pointer p-2 rounded",
                    isActive ? "text-white bg-gray-800" : "hover:text-white hover:bg-gray-800",
                  ].join(" ")
                }
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ) : (
              <button
                type="button"
                className="w-full text-left flex items-center space-x-3 cursor-pointer hover:text-white hover:bg-gray-800 p-2 rounded"
                onClick={item.action}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;
