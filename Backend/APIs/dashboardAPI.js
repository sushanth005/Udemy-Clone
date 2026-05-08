import exp from "express";
import { userModel } from "../Models/UserModel.js";
import { courseModel } from "../Models/CourseModel.js";
import { verifyToken } from "../Middlewares/verifyToken.js";

const dashboardAPI = exp.Router();

// Get user dashboard data
dashboardAPI.get("/user", verifyToken("STUDENT", "MENTOR", "ADMIN"), async (req, res) => {
  try {
    const userId = req.user.id;

    // Get user data
    const user = await userModel.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Redirect based on role
    if (user.role === "STUDENT") {
      return res.redirect(307, "/api/dashboard/student");
    } else if (user.role === "MENTOR") {
      return res.redirect(307, "/api/dashboard/mentor");
    } else {
      return res.status(400).json({ message: "Invalid user role" });
    }
  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Student Dashboard
dashboardAPI.get("/student", verifyToken("STUDENT"), async (req, res) => {
  try {
    const userId = req.user.id;

    // Get user data
    const user = await userModel.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Get enrolled courses with progress
    const enrolledCourses = await courseModel.find({
      _id: { $in: user.enrolledCourses }
    }).populate("instructor", "firstName lastName");

    // Calculate courses with progress from enrollments
    const coursesWithProgress = enrolledCourses.map(course => {
      const enrollment = course.enrollments.find(enroll =>
        enroll.student.toString() === userId
      );

      return {
        _id: course._id,
        title: course.title,
        instructor: course.instructor,
        thumbnailUrl: course.thumbnailUrl,
        progress: enrollment ? enrollment.progress : 0,
        completed: enrollment ? enrollment.completed : false,
        lastAccessed: enrollment ? enrollment.enrolledAt : new Date()
      };
    });

    // Calculate stats
    const completedCourses = coursesWithProgress.filter(course => course.completed).length;
    const totalCertificates = user.certificates.length;
    const totalHours = coursesWithProgress.reduce((total, course) => {
      // Assuming each course has some duration, for now using a placeholder
      return total + (course.progress / 100) * 10; // 10 hours per course as example
    }, 0);

    const stats = [
      { value: completedCourses.toString(), label: "Courses Completed" },
      { value: totalCertificates.toString(), label: "Certificates Earned" },
      { value: Math.round(totalHours).toString(), label: "Hours Learned" },
      { value: user.averageRating.toFixed(1), label: "Average Rating" }
    ];

    // Get achievements (based on certificates and milestones)
    const achievements = [];
    if (completedCourses > 0) {
      achievements.push({
        title: "First Course Completed",
        description: "Completed your first course on the platform",
        earnedAt: user.certificates[0]?.issuedAt || new Date()
      });
    }
    if (completedCourses >= 5) {
      achievements.push({
        title: "Learning Enthusiast",
        description: "Completed 5 courses",
        earnedAt: new Date()
      });
    }

    // Get purchase history from course payments
    const purchasedCourses = await courseModel.find({
      "payments.student": userId,
      "payments.paymentStatus": "SUCCESS"
    }).select("title payments");

    const purchases = purchasedCourses.map(course => {
      const payment = course.payments.find(p => p.student.toString() === userId);
      return {
        courseName: course.title,
        date: payment.paidAt.toISOString().split('T')[0],
        amount: payment.amount
      };
    });

    // Mock notifications (in a real app, this would be a separate model)
    const notifications = [
      {
        title: "Welcome to your student dashboard!",
        time: "Just now",
        type: "welcome"
      }
    ];

    // Add recent course completion notifications
    const recentlyCompleted = coursesWithProgress.filter(course =>
      course.completed && course.lastAccessed > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    );
    recentlyCompleted.forEach(course => {
      notifications.push({
        title: `Certificate earned for ${course.title}`,
        time: "Recently",
        type: "certificate"
      });
    });

    res.json({
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        profileImageUrl: user.profileImageUrl,
        bio: user.bio,
        skills: user.skills
      },
      courses: coursesWithProgress,
      stats,
      achievements,
      purchases,
      notifications
    });

  } catch (error) {
    console.error("Student dashboard error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Mentor Dashboard
dashboardAPI.get("/mentor", verifyToken("MENTOR"), async (req, res) => {
  try {
    const userId = req.user.id;

    // Get user data
    const user = await userModel.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Get created courses
    const createdCourses = await courseModel.find({
      instructor: userId
    }).populate("enrollments.student", "firstName lastName");

    // Calculate mentor stats
    const totalCourses = createdCourses.length;
    const totalStudents = createdCourses.reduce((total, course) => total + course.totalStudents, 0);
    const totalEarnings = user.totalEarnings;
    const averageRating = user.averageRating;

    const stats = [
      { value: totalCourses.toString(), label: "Courses Created" },
      { value: totalStudents.toString(), label: "Total Students" },
      { value: `₹${totalEarnings}`, label: "Total Earnings" },
      { value: averageRating.toFixed(1), label: "Average Rating" }
    ];

    // Get earnings overview (mock data for now)
    const earnings = [
      {
        period: "This Month",
        amount: Math.floor(totalEarnings * 0.3)
      },
      {
        period: "Last Month",
        amount: Math.floor(totalEarnings * 0.25)
      },
      {
        period: "This Year",
        amount: totalEarnings
      }
    ];

    // Get student analytics
    const students = createdCourses.map(course => ({
      courseName: course.title,
      totalStudents: course.totalStudents,
      completionRate: course.enrollments.length > 0 ?
        Math.round((course.enrollments.filter(e => e.completed).length / course.enrollments.length) * 100) : 0
    }));

    // Mock notifications for mentors
    const notifications = [
      {
        title: "Welcome to your mentor dashboard!",
        time: "Just now",
        type: "welcome"
      }
    ];

    // Add recent enrollment notifications
    const recentEnrollments = createdCourses.filter(course =>
      course.enrollments.some(e => e.enrolledAt > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000))
    );
    recentEnrollments.forEach(course => {
      const recentCount = course.enrollments.filter(e =>
        e.enrolledAt > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
      ).length;
      if (recentCount > 0) {
        notifications.push({
          title: `${recentCount} new enrollment(s) in ${course.title}`,
          time: "This week",
          type: "enrollment"
        });
      }
    });

    res.json({
      user: {
        _id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        profileImageUrl: user.profileImageUrl,
        bio: user.bio,
        skills: user.skills
      },
      courses: createdCourses.map(course => ({
        _id: course._id,
        title: course.title,
        totalStudents: course.totalStudents,
        averageRating: course.averageRating,
        published: course.published
      })),
      stats,
      earnings,
      students,
      notifications
    });

  } catch (error) {
    console.error("Mentor dashboard error:", error);
    res.status(500).json({ error: error.message });
  }
});

export default dashboardAPI;