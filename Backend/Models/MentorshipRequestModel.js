import { Schema, model } from "mongoose";

const mentorshipRequestSchema = new Schema(
  {
    student: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
      index: true,
    },
    mentor: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ["PENDING", "ACCEPTED", "REJECTED"],
      default: "PENDING",
      index: true,
    },
    message: {
      type: String,
      default: "",
      trim: true,
      maxlength: 500,
    },
  },
  { timestamps: true }
);

mentorshipRequestSchema.index({ student: 1, mentor: 1 }, { unique: true });

export const mentorshipRequestModel = model("mentorship_request", mentorshipRequestSchema);

