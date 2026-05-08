import exp from "express";
import { verifyToken } from "../Middlewares/verifyToken.js";
import { mentorshipRequestModel } from "../Models/MentorshipRequestModel.js";
import { userModel } from "../Models/UserModel.js";

const mentorshipAPI = exp.Router();

// List mentors (for students to browse/connect)
mentorshipAPI.get("/mentors", verifyToken("STUDENT"), async (req, res) => {
  try {
    const mentors = await userModel
      .find({ role: "MENTOR", isUserActive: true })
      .select("_id firstName lastName email profileImageUrl bio skills averageRating totalStudents");
    res.json(mentors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create/Update a mentorship request (student -> mentor)
mentorshipAPI.post("/request", verifyToken("STUDENT"), async (req, res) => {
  try {
    const studentId = req.user.id;
    const { mentorId, message } = req.body;

    const mentor = await userModel.findById(mentorId).select("_id role isUserActive");
    if (!mentor || mentor.role !== "MENTOR" || mentor.isUserActive === false) {
      return res.status(404).json({ message: "Mentor not found" });
    }

    const doc = await mentorshipRequestModel.findOneAndUpdate(
      { student: studentId, mentor: mentorId },
      { $setOnInsert: { student: studentId, mentor: mentorId }, $set: { message: message || "", status: "PENDING" } },
      { new: true, upsert: true }
    );

    res.status(201).json({ message: "Request sent", request: doc });
  } catch (err) {
    if (String(err?.code) === "11000") {
      return res.status(400).json({ message: "Request already exists" });
    }
    res.status(500).json({ error: err.message });
  }
});

// Student: see their requests
mentorshipAPI.get("/student/requests", verifyToken("STUDENT"), async (req, res) => {
  try {
    const requests = await mentorshipRequestModel
      .find({ student: req.user.id })
      .sort({ createdAt: -1 })
      .populate("mentor", "firstName lastName email profileImageUrl bio skills");
    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Mentor: see incoming requests
mentorshipAPI.get("/mentor/requests", verifyToken("MENTOR"), async (req, res) => {
  try {
    const requests = await mentorshipRequestModel
      .find({ mentor: req.user.id })
      .sort({ createdAt: -1 })
      .populate("student", "firstName lastName email profileImageUrl bio skills");
    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Mentor: accept/reject a request
mentorshipAPI.patch("/mentor/requests/:requestId", verifyToken("MENTOR"), async (req, res) => {
  try {
    const { status } = req.body;
    if (!["ACCEPTED", "REJECTED"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const request = await mentorshipRequestModel.findOne({
      _id: req.params.requestId,
      mentor: req.user.id,
    });

    if (!request) return res.status(404).json({ message: "Request not found" });

    request.status = status;
    await request.save();

    res.json({ message: `Request ${status.toLowerCase()}`, request });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default mentorshipAPI;

