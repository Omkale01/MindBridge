import { useState, useEffect } from "react";
import axiosInstance from "../lib/axios";
import Navbar2 from "../components/layout/Navbar2";

const categoryConfig = {
  Breathing: { icon: "🌬️", color: "#2C4A35" },
  Grounding: { icon: "🌿", color: "#3D5A47" },
  "Thought Work": { icon: "💭", color: "#5C7A6A" },
  Movement: { icon: "🚶", color: "#4A6355" },
  Mindfulness: { icon: "🧘", color: "#2C4A35" },
};

const moodConfig = {
  great: { emoji: "😄", label: "Great" },
  good: { emoji: "🙂", label: "Good" },
  okay: { emoji: "😐", label: "Okay" },
  low: { emoji: "😔", label: "Low" },
  difficult: { emoji: "😢", label: "Difficult" },
};

const ExerciseCard = ({ exercise, index }) => {
  const [expanded, setExpanded] = useState(false);
  const config = categoryConfig[exercise.category] || {
    icon: "✨",
    color: "#2C4A35",
  };

  return (
    <div
      className="rounded-2xl overflow-hidden animate-fade-up"
      style={{
        backgroundColor: "#FFFFFF",
        border: "1.5px solid #EAE4DC",
        animationDelay: `${index * 0.1 + 0.2}s`,
      }}
    >
      {/* Card header */}
      <div
        className="px-6 py-5 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
              style={{ backgroundColor: "#F0EBE3" }}
            >
              {config.icon}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="text-xs font-medium px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: "#F0EBE3",
                    color: config.color,
                  }}
                >
                  {exercise.category}
                </span>
                <span className="text-xs" style={{ color: "#B0A8A0" }}>
                  {exercise.duration}
                </span>
              </div>
              <h3
                className="font-serif text-base font-medium"
                style={{ color: "#2C4A35" }}
              >
                {exercise.title}
              </h3>
              <p className="text-sm mt-1" style={{ color: "#8A8078" }}>
                {exercise.description}
              </p>
            </div>
          </div>
          <div
            className="flex-shrink-0 mt-1 transition-transform duration-300"
            style={{
              color: "#B0A8A0",
              transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
            }}
          >
            ↓
          </div>
        </div>
      </div>

      {/* Steps — expandable */}
      {expanded && (
        <div className="px-6 pb-5" style={{ borderTop: "1px solid #F0EBE3" }}>
          <p
            className="text-xs font-medium mt-4 mb-3 uppercase tracking-wide"
            style={{ color: "#B0A8A0" }}
          >
            Steps
          </p>
          <div className="space-y-3">
            {exercise.steps.map((step, i) => (
              <div key={i} className="flex gap-3">
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5"
                  style={{
                    backgroundColor: "#F0EBE3",
                    color: config.color,
                  }}
                >
                  {i + 1}
                </div>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#4A4540" }}
                >
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const SkeletonCard = () => (
  <div
    className="rounded-2xl p-6"
    style={{ backgroundColor: "#FFFFFF", border: "1.5px solid #EAE4DC" }}
  >
    <div className="flex gap-4">
      <div className="w-11 h-11 rounded-xl skeleton flex-shrink-0" />
      <div className="flex-1 space-y-2">
        <div className="h-3 w-24 rounded-full skeleton" />
        <div className="h-4 w-40 rounded-full skeleton" />
        <div className="h-3 w-full rounded-full skeleton" />
      </div>
    </div>
  </div>
);

const CBTPage = () => {
  const [exercises, setExercises] = useState([]);
  const [mood, setMood] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchExercises = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await axiosInstance.get("/cbt/suggest");
      setExercises(res.data.exercises);
      setMood(res.data.mood);
    } catch (err) {
      console.error("Failed to fetch CBT exercises:", err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExercises();
  }, []);

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F7F3EE" }}>
      <Navbar2 />

      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="mb-8 animate-fade-up">
          <h1 className="font-serif text-3xl mb-1" style={{ color: "#2C4A35" }}>
            Your Exercises
          </h1>
          <p className="text-sm" style={{ color: "#8A8078" }}>
            Personalized for how you're feeling right now
          </p>
        </div>

        {/* Mood context pill */}
        {mood && !loading && (
          <div
            className="mb-6 animate-fade-up"
            style={{ animationDelay: "0.1s" }}
          >
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1.5px solid #EAE4DC",
              }}
            >
              <span className="text-sm" style={{ color: "#8A8078" }}>
                Based on your current mood:
              </span>
              <span
                className="text-sm font-medium"
                style={{ color: "#2C4A35" }}
              >
                {moodConfig[mood]?.emoji} {moodConfig[mood]?.label || mood}
              </span>
            </div>
          </div>
        )}

        {/* Loading state */}
        {loading && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6 px-1">
              <div className="text-xl animate-float">🧠</div>
              <p className="text-sm" style={{ color: "#8A8078" }}>
                Personalizing exercises for you...
              </p>
            </div>
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        )}

        {/* Error state */}
        {error && !loading && (
          <div
            className="rounded-2xl p-8 text-center"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #EAE4DC",
            }}
          >
            <p className="text-3xl mb-3">😔</p>
            <p className="text-sm mb-4" style={{ color: "#8A8078" }}>
              Couldn't load exercises right now.
            </p>
            <button
              onClick={fetchExercises}
              className="px-5 py-2 rounded-lg text-sm font-medium transition-all"
              style={{ backgroundColor: "#2C4A35", color: "#FFFFFF" }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#3D5A47")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#2C4A35")}
            >
              Try again
            </button>
          </div>
        )}

        {/* Exercise cards */}
        {!loading && !error && exercises.length > 0 && (
          <>
            <div className="space-y-4">
              {exercises.map((exercise, i) => (
                <ExerciseCard key={i} exercise={exercise} index={i} />
              ))}
            </div>

            {/* Refresh button */}
            <div className="mt-8 text-center">
              <button
                onClick={fetchExercises}
                className="px-6 py-2.5 rounded-xl text-sm font-medium transition-all"
                style={{
                  backgroundColor: "transparent",
                  border: "1.5px solid #EAE4DC",
                  color: "#8A8078",
                }}
                onMouseEnter={(e) => {
                  e.target.style.borderColor = "#2C4A35";
                  e.target.style.color = "#2C4A35";
                }}
                onMouseLeave={(e) => {
                  e.target.style.borderColor = "#EAE4DC";
                  e.target.style.color = "#8A8078";
                }}
              >
                ↻ Refresh suggestions
              </button>
            </div>
          </>
        )}

        <div className="h-10" />
      </div>
    </div>
  );
};

export default CBTPage;
