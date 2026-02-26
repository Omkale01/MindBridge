import mongoose from "mongoose";

const journalSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
      default: "Untitled Entry",
    },
    content: {
      type: String,
      required: [true, "Journal content cannot be empty"],
      trim: true,
      maxlength: [5000, "Entry cannot exceed 5000 characters"],
    },
    mood: {
      type: String,
      enum: ["great", "good", "okay", "low", "difficult"],
      default: "okay",
    },
    wordCount: {
      type: Number,
      default: 0,
    },
    isCrisis: {
      type: Boolean,
      default: false,
    },
    analysis: {
      emotionalTone: { type: String, default: "" },
      keyThemes: [{ type: String }],
      patterns: { type: String, default: "" },
      gentleReframe: { type: String, default: "" },
      actionableSuggestion: { type: String, default: "" },
      affirmation: { type: String, default: "" },
      generatedAt: { type: Date },
    },
  },
  { timestamps: true },
);

journalSchema.pre("save", function () {
  if (!this.isModified("content")) return;
  this.wordCount = this.content
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0).length;
});

export default mongoose.model("Journal", journalSchema);
