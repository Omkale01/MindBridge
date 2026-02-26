import Journal from "../models/Journal.js";
import Mood from "../models/Mood.js";
import User from "../models/User.js";
import { getWeeklyReportAI } from "../config/gemini.js";

// All milestone definitions
const MILESTONE_DEFINITIONS = [
  {
    key: "first_entry",
    label: "First Entry ✍️",
    check: (entries) => entries.length >= 1,
  },
  {
    key: "entries_5",
    label: "5 Entries 📓",
    check: (entries) => entries.length >= 5,
  },
  {
    key: "entries_10",
    label: "10 Entries 🔖",
    check: (entries) => entries.length >= 10,
  },
  {
    key: "entries_25",
    label: "25 Entries 🌿",
    check: (entries) => entries.length >= 25,
  },
  {
    key: "words_100",
    label: "100 Words ✨",
    check: (entries) => totalWords(entries) >= 100,
  },
  {
    key: "words_1000",
    label: "1,000 Words 📚",
    check: (entries) => totalWords(entries) >= 1000,
  },
  {
    key: "streak_3",
    label: "3-Day Streak 🔥",
    check: (entries) => getStreak(entries) >= 3,
  },
  {
    key: "streak_7",
    label: "7-Day Streak 🌟",
    check: (entries) => getStreak(entries) >= 7,
  },
  {
    key: "streak_14",
    label: "14-Day Streak 💎",
    check: (entries) => getStreak(entries) >= 14,
  },
];

const totalWords = (entries) =>
  entries.reduce((sum, e) => sum + (e.wordCount || 0), 0);

const getStreak = (entries) => {
  if (entries.length === 0) return 0;
  const dates = entries.map(
    (e) => new Date(e.createdAt).toISOString().split("T")[0],
  );
  const uniqueDates = [...new Set(dates)].sort().reverse();
  let streak = 0;
  const today = new Date().toISOString().split("T")[0];
  let current = today;

  for (const date of uniqueDates) {
    if (date === current) {
      streak++;
      const d = new Date(current);
      d.setDate(d.getDate() - 1);
      current = d.toISOString().split("T")[0];
    } else break;
  }
  return streak;
};

// Check and award any new milestones
const checkAndAwardMilestones = async (user, entries) => {
  const earnedKeys = new Set(user.milestones.map((m) => m.key));
  const newMilestones = [];

  for (const def of MILESTONE_DEFINITIONS) {
    if (!earnedKeys.has(def.key) && def.check(entries)) {
      newMilestones.push({
        key: def.key,
        label: def.label,
        earnedAt: new Date(),
      });
    }
  }

  if (newMilestones.length > 0) {
    user.milestones.push(...newMilestones);
    await user.save();
  }

  return newMilestones;
};

// @desc    Get streak, milestones, stats
// @route   GET /api/progress
export const getProgress = async (req, res) => {
  try {
    const [entries, user] = await Promise.all([
      Journal.find({ user: req.user.id }).sort({ createdAt: -1 }),
      User.findById(req.user.id),
    ]);

    const streak = getStreak(entries);
    const words = totalWords(entries);
    const newMilestones = await checkAndAwardMilestones(user, entries);

    res.status(200).json({
      success: true,
      streak,
      totalEntries: entries.length,
      totalWords: words,
      milestones: user.milestones,
      newMilestones,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get AI weekly report
// @route   GET /api/progress/report
export const getWeeklyReport = async (req, res) => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const [entries, moods] = await Promise.all([
      Journal.find({
        user: req.user.id,
        createdAt: { $gte: sevenDaysAgo },
      }).sort({ createdAt: -1 }),
      Mood.find({
        user: req.user.id,
        date: { $gte: sevenDaysAgo.toISOString().split("T")[0] },
      }).sort({ date: -1 }),
    ]);

    if (entries.length === 0 && moods.length === 0) {
      return res.status(200).json({
        success: true,
        hasData: false,
        report: null,
      });
    }

    const report = await getWeeklyReportAI(entries, moods);

    res.status(200).json({
      success: true,
      hasData: true,
      report,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
