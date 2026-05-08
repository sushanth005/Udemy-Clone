import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    firstName: {
      type: String,
      required: [true, "First name is required"],
      trim: true,
    },
    lastName: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password required"],
    },
    role: {
      type: String,
      enum: ["STUDENT", "MENTOR", "ADMIN"],
      required: true,
    },
    profileImageUrl: {
      type: String,
      default: "",
    },
    bio: {
      type: String,
      default: "",
    },
    skills: {
      type: [String],
      default: [],
    },
    enrolledCourses: [{ type: Schema.Types.ObjectId, ref: "course" }],
    createdCourses: [{ type: Schema.Types.ObjectId, ref: "course" }],
    wishlist: [{ type: Schema.Types.ObjectId, ref: "course" }],
    certificates: [
      {
        title: String,
        courseId: { type: Schema.Types.ObjectId, ref: "course" },
        issuedAt: { type: Date, default: Date.now },
      },
    ],
    totalEarnings: { type: Number, default: 0 },
    averageRating: { type: Number, default: 0 },
    totalStudents: { type: Number, default: 0 },
    isUserActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// ✅ Safe export: reuse existing model if already compiled
export const userModel =
  mongoose.models.user || mongoose.model("user", userSchema);
