import Mood from "../models/Mood.js";
import Journal from "../models/Journal.js";
import { getCBTExercises } from "../config/gemini.js";

// @desc    Get personalized CBT exercise suggestions
// @route   GET /api/cbt/suggest
export const getCBTSuggestions = async (req, res) => {
  try {
    // Get the most recent mood check-in
    const latestMood = await Mood.findOne({ user: req.user.id }).sort({
      date: -1,
    });

    // Get last 3 journal entries to extract themes
    const recentEntries = await Journal.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .limit(3);

    // Build context for AI
    const moodContext = latestMood ? latestMood.mood : "okay";

    const journalContext =
      recentEntries.length > 0
        ? recentEntries
            .map((e) => {
              const themes =
                e.aiAnalysis?.keyThemes?.join(", ") || "general reflection";
              const tone = e.aiAnalysis?.emotionalTone || "";
              return `- Entry mood: ${e.mood}, themes: ${themes}${tone ? `, tone: ${tone}` : ""}`;
            })
            .join("\n")
        : "No recent journal entries.";

    const exercises = await getCBTExercises(moodContext, journalContext);

    res.status(200).json({
      success: true,
      mood: moodContext,
      exercises,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
