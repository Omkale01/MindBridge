import mongoose from "mongoose";

const moodSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    mood: {
      type: String,
      enum: ["great", "good", "okay", "low", "difficult"],
      required: true,
    },
    note: {
      type: String,
      trim: true,
      maxlength: [200, "Note cannot exceed 200 characters"],
      default: "",
    },
    date: {
      type: String, // stored as YYYY-MM-DD string for easy daily lookup
      required: true,
    },
  },
  { timestamps: true },
);

// One check-in per user per day — compound unique index
moodSchema.index({ user: 1, date: 1 }, { unique: true });

export default mongoose.model("Mood", moodSchema);
