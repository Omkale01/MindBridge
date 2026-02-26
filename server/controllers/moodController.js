import Mood from "../models/Mood.js";

// Helper — get today's date as YYYY-MM-DD in user's local time
const getTodayDate = () => {
  return new Date().toISOString().split("T")[0];
};

// @desc    Create today's mood check-in
// @route   POST /api/mood
export const checkIn = async (req, res) => {
  try {
    const { mood, note } = req.body;
    const date = getTodayDate();

    // Check if already checked in today
    const existing = await Mood.findOne({ user: req.user.id, date });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "You have already checked in today",
        checkIn: existing,
      });
    }

    const checkIn = await Mood.create({
      user: req.user.id,
      mood,
      note: note || "",
      date,
    });

    res.status(201).json({
      success: true,
      checkIn,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get today's mood check-in
// @route   GET /api/mood/today
export const getTodayMood = async (req, res) => {
  try {
    const date = getTodayDate();
    const checkIn = await Mood.findOne({ user: req.user.id, date });

    res.status(200).json({
      success: true,
      checkIn: checkIn || null,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// @desc    Get last 30 days of mood check-ins
// @route   GET /api/mood/history
export const getMoodHistory = async (req, res) => {
  try {
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const fromDate = thirtyDaysAgo.toISOString().split("T")[0];

    const history = await Mood.find({
      user: req.user.id,
      date: { $gte: fromDate },
    }).sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: history.length,
      history,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
