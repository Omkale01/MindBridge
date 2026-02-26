import Journal from "../models/Journal.js";
import { analyzeJournalEntry } from "../config/gemini.js";

export const createEntry = async (req, res) => {
  try {
    const { title, content, mood } = req.body;

    if (!content || content.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "Journal content cannot be empty",
      });
    }

    const entry = await Journal.create({
      user: req.user.id,
      title: title || "Untitled Entry",
      content,
      mood: mood || "okay",
    });

    const analysis = await analyzeJournalEntry(content, mood);
    const { crisisDetected, ...analysisFields } = analysis;

    entry.analysis = {
      ...analysisFields,
      generatedAt: new Date(),
    };
    entry.isCrisis = crisisDetected === true;
    await entry.save();

    res.status(201).json({ success: true, entry });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getEntries = async (req, res) => {
  try {
    const entries = await Journal.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .select("-__v");

    res.status(200).json({ success: true, count: entries.length, entries });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getEntry = async (req, res) => {
  try {
    const entry = await Journal.findById(req.params.id);

    if (!entry) {
      return res
        .status(404)
        .json({ success: false, message: "Entry not found" });
    }

    if (entry.user.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to access this entry",
      });
    }

    res.status(200).json({ success: true, entry });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteEntry = async (req, res) => {
  try {
    const entry = await Journal.findById(req.params.id);

    if (!entry) {
      return res
        .status(404)
        .json({ success: false, message: "Entry not found" });
    }

    if (entry.user.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this entry",
      });
    }

    await entry.deleteOne();
    res
      .status(200)
      .json({ success: true, message: "Entry deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
