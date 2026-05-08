import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Core components
import Root from "./Components/Root";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import Upload from "./Components/Upload";
import DashboardRouter from "./Components/DashboardRouter";
import Home from "./Components/Home";

// Dashboard pages
import DashboardLayout from "./dashboard/DashboardLayout.jsx";
import StudentOverview from "./pages/StudentOverview.jsx";
import MentorOverview from "./pages/MentorOverview.jsx";
import Mentors from "./pages/Mentors.jsx";
import StudentRequests from "./pages/StudentRequests.jsx";
import MentorRequests from "./pages/MentorRequests.jsx";
import ComingSoon from "./pages/ComingSoon.jsx";

// Course pages
import CourseDetails from "./pages/CourseDetails.jsx";
import CoursesByCategory from "./Components/CoursesByCategory";
import Latest from "./Components/Latest";
import CourseDetail from "./Components/CourseDetail";
import SearchResults from "./Components/SearchResults";
import Cart from "./Components/Cart";

function App() {
  const routerObj = createBrowserRouter([
    {
      path: "/",
      element: <Root />,
      children: [
        { index: true, element: <Home /> },
        { path: "login", element: <Login /> },
        { path: "signup", element: <Signup /> },
        { path: "upload", element: <Upload /> },
        { path: "courses/:category", element: <CoursesByCategory /> },
        { path: "latest", element: <Latest /> },
        { path: "course/:id", element: <CourseDetail /> },
        { path: "search", element: <SearchResults /> },
        { path: "cart", element: <Cart /> },
      ],
    },

    {
      path: "/profile",
      element: <DashboardLayout />,
      children: [
        { index: true, element: <DashboardRouter /> },
        { path: "student", element: <StudentOverview /> },
        { path: "mentor", element: <MentorOverview /> },
        { path: "mentors", element: <Mentors /> },
        { path: "student-requests", element: <StudentRequests /> },
        { path: "requests", element: <MentorRequests /> },
        { path: "learning", element: <ComingSoon title="My Learning" /> },
        { path: "purchases", element: <ComingSoon title="Purchase History" /> },
        { path: "certificates", element: <ComingSoon title="Certificates" /> },
        { path: "notifications", element: <ComingSoon title="Notifications" /> },
        { path: "settings", element: <ComingSoon title="Settings" /> },
        { path: "courses", element: <ComingSoon title="My Courses" /> },
        { path: "earnings", element: <ComingSoon title="Earnings" /> },
        { path: "students", element: <ComingSoon title="Students" /> },
        { path: "analytics", element: <ComingSoon title="Analytics" /> },
      ],
    },

    // Extra routes
    { path: "/home", element: <Home /> },
    { path: "/course/:courseId", element: <CourseDetails /> },
  ]);

  return <RouterProvider router={routerObj} />;
}

export default App;
