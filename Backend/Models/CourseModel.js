import mongoose, { Schema } from "mongoose";

const courseSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String, required: true },

    instructor: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    thumbnailUrl: { type: String, default: "" },
    published: { type: Boolean, default: false },

    level: {
      type: String,
      enum: ["BEGINNER", "INTERMEDIATE", "ADVANCED"],
      default: "BEGINNER",
    },

    language: { type: String, default: "English" },
    totalDuration: { type: Number, default: 0 },
    totalStudents: { type: Number, default: 0 },
    averageRating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },

    lessons: [
      {
        title: String,
        contentUrl: String,
        duration: Number,
        order: Number,
        isPreviewFree: { type: Boolean, default: false },
      },
    ],

    enrollments: [
      {
        student: { type: Schema.Types.ObjectId, ref: "user" },
        enrolledAt: { type: Date, default: Date.now },
        progress: { type: Number, default: 0 },
        completed: { type: Boolean, default: false },
        completedAt: Date,
      },
    ],

    reviews: [
      {
        student: { type: Schema.Types.ObjectId, ref: "user" },
        rating: { type: Number, min: 1, max: 5 },
        comment: String,
        reviewedAt: { type: Date, default: Date.now },
      },
    ],

    payments: [
      {
        student: { type: Schema.Types.ObjectId, ref: "user" },
        amount: Number,
        paymentStatus: {
          type: String,
          enum: ["PENDING", "SUCCESS", "FAILED"],
          default: "PENDING",
        },
        transactionId: String,
        paidAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

// ✅ Safe export: reuse existing model if already compiled
export const courseModel =
  mongoose.models.course || mongoose.model("course", courseSchema);
