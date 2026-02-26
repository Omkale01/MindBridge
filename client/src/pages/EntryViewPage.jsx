import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axiosInstance from "../lib/axios";
import Navbar2 from "../components/layout/Navbar2";

const moodConfig = {
  great: { emoji: "😄", color: "#E8F5E9", text: "#2E7D32" },
  good: { emoji: "🙂", color: "#E8F5E9", text: "#388E3C" },
  okay: { emoji: "😐", color: "#FFF8E1", text: "#F57F17" },
  low: { emoji: "😔", color: "#FFF3E0", text: "#E65100" },
  difficult: { emoji: "😢", color: "#FCE4EC", text: "#C62828" },
};

// Crisis support banner — gentle, non-alarming
const CrisisBanner = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      className="rounded-2xl p-5 mb-8 animate-fade-up"
      style={{
        backgroundColor: "#FFF8F0",
        border: "1.5px solid #F5C99A",
      }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="text-xl mt-0.5">🤍</span>
          <div>
            <p
              className="text-sm font-medium mb-1"
              style={{ color: "#7A3B00" }}
            >
              You don't have to carry this alone
            </p>
            <p
              className="text-sm leading-relaxed mb-3"
              style={{ color: "#A05A20" }}
            >
              It takes courage to put feelings like these into words. If you're
              going through something heavy right now, please know that support
              is available — and reaching out is a sign of strength.
            </p>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-xs" style={{ color: "#B06A30" }}>
                  📞
                </span>
                <p className="text-xs" style={{ color: "#7A3B00" }}>
                  <span className="font-medium">iCall India</span> — 9152987821
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs" style={{ color: "#B06A30" }}>
                  📞
                </span>
                <p className="text-xs" style={{ color: "#7A3B00" }}>
                  <span className="font-medium">Vandrevala Foundation</span> —
                  1860-2662-345 (24/7)
                </p>
              </div>
            </div>
          </div>
        </div>
        <button
          onClick={() => setDismissed(true)}
          className="flex-shrink-0 text-lg leading-none transition-opacity hover:opacity-50"
          style={{ color: "#C08050" }}
          aria-label="Dismiss"
        >
          ×
        </button>
      </div>
    </div>
  );
};

const AnalysisSection = ({ analysis }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  if (!analysis?.emotionalTone) return null;

  return (
    <div
      className="mt-12 transition-all duration-700"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
      }}
    >
      {/* Section header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="h-px flex-1" style={{ backgroundColor: "#E4DDD5" }} />
        <span
          className="text-xs font-medium tracking-widest uppercase"
          style={{ color: "#B0A8A0" }}
        >
          AI Reflection
        </span>
        <div className="h-px flex-1" style={{ backgroundColor: "#E4DDD5" }} />
      </div>

      <div className="space-y-4">
        {/* Emotional tone */}
        <div
          className="rounded-2xl p-5"
          style={{ backgroundColor: "#FFFFFF", border: "1.5px solid #EAE4DC" }}
        >
          <p
            className="text-xs font-medium tracking-wide uppercase mb-2"
            style={{ color: "#B0A8A0" }}
          >
            Emotional Tone
          </p>
          <p
            className="text-sm leading-relaxed font-serif italic"
            style={{ color: "#3A3330" }}
          >
            "{analysis.emotionalTone}"
          </p>
        </div>

        {/* Key themes */}
        <div
          className="rounded-2xl p-5"
          style={{ backgroundColor: "#FFFFFF", border: "1.5px solid #EAE4DC" }}
        >
          <p
            className="text-xs font-medium tracking-wide uppercase mb-3"
            style={{ color: "#B0A8A0" }}
          >
            Key Themes
          </p>
          <div className="flex flex-wrap gap-2">
            {analysis.keyThemes.map((theme, i) => (
              <span
                key={i}
                className="px-3 py-1 rounded-full text-xs font-medium"
                style={{ backgroundColor: "#EDF4EF", color: "#2C4A35" }}
              >
                {theme}
              </span>
            ))}
          </div>
        </div>

        {/* Patterns */}
        <div
          className="rounded-2xl p-5"
          style={{ backgroundColor: "#FFFFFF", border: "1.5px solid #EAE4DC" }}
        >
          <p
            className="text-xs font-medium tracking-wide uppercase mb-2"
            style={{ color: "#B0A8A0" }}
          >
            Patterns Noticed
          </p>
          <p className="text-sm leading-relaxed" style={{ color: "#4A4540" }}>
            {analysis.patterns}
          </p>
        </div>

        {/* Gentle reframe */}
        <div
          className="rounded-2xl p-5"
          style={{ backgroundColor: "#F0F7F2", border: "1.5px solid #C8DFD0" }}
        >
          <p
            className="text-xs font-medium tracking-wide uppercase mb-2"
            style={{ color: "#5A8A68" }}
          >
            A Gentle Perspective
          </p>
          <p className="text-sm leading-relaxed" style={{ color: "#2C4A35" }}>
            {analysis.gentleReframe}
          </p>
        </div>

        {/* Actionable suggestion */}
        <div
          className="rounded-2xl p-5"
          style={{ backgroundColor: "#FFFBF0", border: "1.5px solid #EDD9A3" }}
        >
          <p
            className="text-xs font-medium tracking-wide uppercase mb-2"
            style={{ color: "#B8860B" }}
          >
            Try This Today
          </p>
          <p className="text-sm leading-relaxed" style={{ color: "#5A4A00" }}>
            {analysis.actionableSuggestion}
          </p>
        </div>

        {/* Affirmation */}
        <div
          className="rounded-2xl p-6 text-center"
          style={{ backgroundColor: "#2C4A35" }}
        >
          <p
            className="text-xs font-medium tracking-widest uppercase mb-3"
            style={{ color: "#7FAD8A" }}
          >
            Your Affirmation
          </p>
          <p
            className="font-serif italic text-lg leading-relaxed"
            style={{ color: "#FFFFFF" }}
          >
            "{analysis.affirmation}"
          </p>
        </div>
      </div>
    </div>
  );
};

const EntryViewPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [entry, setEntry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchEntry = async () => {
      try {
        const res = await axiosInstance.get(`/journal/${id}`);
        setEntry(res.data.entry);
      } catch (err) {
        setError("Entry not found or you do not have access to it");
      } finally {
        setLoading(false);
      }
    };
    fetchEntry();
  }, [id]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading)
    return (
      <div className="min-h-screen" style={{ backgroundColor: "#F7F3EE" }}>
        <Navbar2 />
        <div className="flex items-center justify-center h-[80vh]">
          <div className="text-center">
            <div className="text-3xl mb-3 animate-float">📖</div>
            <p className="text-sm" style={{ color: "#8A8078" }}>
              Loading your entry...
            </p>
          </div>
        </div>
      </div>
    );

  if (error)
    return (
      <div className="min-h-screen" style={{ backgroundColor: "#F7F3EE" }}>
        <Navbar2 />
        <div className="flex flex-col items-center justify-center h-[80vh] gap-4">
          <p style={{ color: "#8A8078" }}>{error}</p>
          <button
            onClick={() => navigate("/dashboard")}
            className="text-sm"
            style={{ color: "#2C4A35" }}
          >
            ← Back to journal
          </button>
        </div>
      </div>
    );

  const mood = moodConfig[entry.mood] || moodConfig.okay;

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F7F3EE" }}>
      <Navbar2 />

      <div className="max-w-2xl mx-auto px-4 py-10 animate-fade-up">
        {/* Back */}
        <button
          onClick={() => navigate("/dashboard")}
          className="text-sm mb-10 flex items-center gap-2 transition-colors"
          style={{ color: "#B0A8A0" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#2C4A35")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#B0A8A0")}
        >
          ← Back to entries
        </button>

        {/* Crisis banner — shown only if isCrisis is true */}
        {entry.isCrisis && <CrisisBanner />}

        {/* Mood badge */}
        <div className="flex items-center gap-3 mb-4">
          <span
            className="text-xs px-3 py-1 rounded-full font-medium"
            style={{ backgroundColor: mood.color, color: mood.text }}
          >
            {mood.emoji} {entry.mood}
          </span>
        </div>

        {/* Title */}
        <h1
          className="font-serif text-3xl mb-3 leading-snug"
          style={{ color: "#2C4A35" }}
        >
          {entry.title}
        </h1>

        {/* Meta */}
        <div
          className="flex items-center gap-3 text-xs mb-8"
          style={{ color: "#B0A8A0" }}
        >
          <span>{formatDate(entry.createdAt)}</span>
          <span>·</span>
          <span>{entry.wordCount} words</span>
        </div>

        {/* Divider */}
        <div className="mb-8" style={{ borderTop: "1px solid #E4DDD5" }} />

        {/* Journal content */}
        <div
          className="text-base leading-8 whitespace-pre-wrap"
          style={{ color: "#3A3330", fontFamily: "Lora, serif" }}
        >
          {entry.content}
        </div>

        {/* AI Analysis */}
        <AnalysisSection analysis={entry.analysis} />

        <div className="h-16" />
      </div>
    </div>
  );
};

export default EntryViewPage;
