import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../lib/axios";
import Navbar2 from "../components/layout/Navbar2";
import MoodSelector from "../components/journal/MoodSelector";

const JournalEditorPage = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [mood, setMood] = useState("okay");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const wordCount =
    content.trim() === ""
      ? 0
      : content
          .trim()
          .split(/\s+/)
          .filter((w) => w.length > 0).length;

  const handleSave = async () => {
    if (!content.trim()) {
      setError("Please write something before saving");
      return;
    }
    setError("");
    setIsSaving(true);
    try {
      await axiosInstance.post("/journal", {
        title: title.trim() || "Untitled Entry",
        content: content.trim(),
        mood,
      });
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save entry");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F7F3EE" }}>
      <Navbar2 />

      <div className="max-w-2xl mx-auto px-4 py-10 animate-fade-up">
        {/* Title */}
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title your entry..."
          maxLength={100}
          className="w-full bg-transparent border-none outline-none mb-6
                   font-serif text-3xl placeholder-opacity-30 transition-all"
          style={{ color: "#2C4A35" }}
        />

        {/* Mood */}
        <div className="mb-6">
          <MoodSelector selected={mood} onChange={setMood} />
        </div>

        {/* Divider */}
        <div className="mb-6" style={{ borderTop: "1px solid #E4DDD5" }} />

        {/* Date stamp */}
        <p className="text-xs mb-4" style={{ color: "#B0A8A0" }}>
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>

        {/* Content */}
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What's on your mind? This is your safe space..."
          maxLength={5000}
          rows={18}
          className="w-full bg-transparent border-none outline-none resize-none
                   text-base leading-8"
          style={{ color: "#3A3330" }}
        />

        <div className="h-24" />
      </div>

      {/* Fixed footer */}
      <div
        className="fixed bottom-0 left-0 right-0 px-6 py-4"
        style={{
          backgroundColor: "rgba(247, 243, 238, 0.9)",
          backdropFilter: "blur(12px)",
          borderTop: "1px solid #E4DDD5",
        }}
      >
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-sm" style={{ color: "#B0A8A0" }}>
              {wordCount} {wordCount === 1 ? "word" : "words"}
            </span>
            {error && (
              <span className="text-sm" style={{ color: "#E53E3E" }}>
                {error}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/dashboard")}
              className="text-sm transition-colors"
              style={{ color: "#B0A8A0" }}
              onMouseEnter={(e) => (e.target.style.color = "#2C4A35")}
              onMouseLeave={(e) => (e.target.style.color = "#B0A8A0")}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className="px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200"
              style={{
                backgroundColor: isSaving ? "#5A8A68" : "#2C4A35",
                color: "#FFFFFF",
              }}
              onMouseEnter={(e) => {
                if (!isSaving) e.target.style.backgroundColor = "#3D5A47";
              }}
              onMouseLeave={(e) => {
                if (!isSaving) e.target.style.backgroundColor = "#2C4A35";
              }}
            >
              {isSaving ? "Saving..." : "Save Entry"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JournalEditorPage;
    