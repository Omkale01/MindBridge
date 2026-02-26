import { useState, useEffect } from "react";
import axiosInstance from "../../lib/axios";

const moods = [
  {
    value: "great",
    emoji: "😄",
    label: "Great",
    color: "#E8F5E9",
    text: "#2E7D32",
  },
  {
    value: "good",
    emoji: "🙂",
    label: "Good",
    color: "#E8F5E9",
    text: "#388E3C",
  },
  {
    value: "okay",
    emoji: "😐",
    label: "Okay",
    color: "#FFF8E1",
    text: "#F57F17",
  },
  {
    value: "low",
    emoji: "😔",
    label: "Low",
    color: "#FFF3E0",
    text: "#E65100",
  },
  {
    value: "difficult",
    emoji: "😢",
    label: "Difficult",
    color: "#FCE4EC",
    text: "#C62828",
  },
];

const MoodCheckIn = ({ onCheckInComplete }) => {
  const [todayMood, setTodayMood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState("");
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Check if already checked in today
  useEffect(() => {
    const fetchToday = async () => {
      try {
        const res = await axiosInstance.get("/mood/today");
        setTodayMood(res.data.checkIn);
      } catch (err) {
        console.error("Failed to fetch today mood:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchToday();
  }, []);

  const handleSubmit = async () => {
    if (!selected) {
      setError("Please select a mood");
      return;
    }
    setError("");
    setSaving(true);

    try {
      const res = await axiosInstance.post("/mood", {
        mood: selected,
        note: note.trim(),
      });
      setTodayMood(res.data.checkIn);
      if (onCheckInComplete) onCheckInComplete(res.data.checkIn);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  // Loading state
  if (loading)
    return (
      <div
        className="rounded-2xl p-6 skeleton mb-8"
        style={{ height: "140px" }}
      />
    );

  // Already checked in today
  if (todayMood) {
    const mood = moods.find((m) => m.value === todayMood.mood);
    return (
      <div
        className="rounded-2xl p-5 mb-8 animate-fade-up"
        style={{ backgroundColor: "#FFFFFF", border: "1.5px solid #EAE4DC" }}
      >
        <div className="flex items-center justify-between">
          <div>
            <p
              className="text-xs font-medium tracking-wide uppercase mb-1"
              style={{ color: "#B0A8A0" }}
            >
              Today's Check-in
            </p>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{mood?.emoji}</span>
              <span
                className="font-serif text-lg capitalize"
                style={{ color: "#2C4A35" }}
              >
                {todayMood.mood}
              </span>
            </div>
            {todayMood.note && (
              <p className="text-sm mt-1" style={{ color: "#8A8078" }}>
                "{todayMood.note}"
              </p>
            )}
          </div>
          <div className="text-right">
            <span
              className="text-xs px-3 py-1 rounded-full"
              style={{ backgroundColor: "#EDF4EF", color: "#2C4A35" }}
            >
              Done for today
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Check-in form
  return (
    <div
      className="rounded-2xl p-6 mb-8 animate-fade-up"
      style={{ backgroundColor: "#FFFFFF", border: "1.5px solid #EAE4DC" }}
    >
      <p
        className="text-xs font-medium tracking-wide uppercase mb-4"
        style={{ color: "#B0A8A0" }}
      >
        How are you feeling today?
      </p>

      {/* Mood selector */}
      <div className="flex items-center gap-2 mb-4">
        {moods.map((mood) => (
          <button
            key={mood.value}
            onClick={() => setSelected(mood.value)}
            className="flex-1 flex flex-col items-center py-3 rounded-xl
                     transition-all duration-200"
            style={{
              backgroundColor: selected === mood.value ? mood.color : "#F7F3EE",
              border:
                selected === mood.value
                  ? `1.5px solid ${mood.text}40`
                  : "1.5px solid transparent",
              transform: selected === mood.value ? "scale(1.05)" : "scale(1)",
            }}
          >
            <span className="text-xl mb-1">{mood.emoji}</span>
            <span
              className="text-xs"
              style={{
                color: selected === mood.value ? mood.text : "#B0A8A0",
              }}
            >
              {mood.label}
            </span>
          </button>
        ))}
      </div>

      {/* Optional note */}
      {selected && (
        <div className="animate-fade-in mb-4">
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a short note (optional)..."
            maxLength={200}
            className="w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all"
            style={{
              backgroundColor: "#F7F3EE",
              border: "1.5px solid #E4DDD5",
              color: "#2C2420",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#3D5A47")}
            onBlur={(e) => (e.target.style.borderColor = "#E4DDD5")}
          />
        </div>
      )}

      {error && (
        <p className="text-xs mb-3" style={{ color: "#E53E3E" }}>
          {error}
        </p>
      )}

      {/* Save button */}
      <div className="flex items-center justify-between">
        <p className="text-xs" style={{ color: "#B0A8A0" }}>
          Takes 10 seconds. Worth it.
        </p>
        <button
          onClick={handleSubmit}
          disabled={saving || !selected}
          className="px-5 py-2 rounded-xl text-sm font-medium transition-all duration-200"
          style={{
            backgroundColor: selected ? "#2C4A35" : "#E4DDD5",
            color: selected ? "#FFFFFF" : "#B0A8A0",
          }}
          onMouseEnter={(e) => {
            if (selected) e.target.style.backgroundColor = "#3D5A47";
          }}
          onMouseLeave={(e) => {
            if (selected) e.target.style.backgroundColor = "#2C4A35";
          }}
        >
          {saving ? "Saving..." : "Save Check-in"}
        </button>
      </div>
    </div>
  );
};

export default MoodCheckIn;
