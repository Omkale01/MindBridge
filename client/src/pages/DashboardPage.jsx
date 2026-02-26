import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../lib/axios";
import Navbar2 from "../components/layout/Navbar2";
import EntryCard from "../components/journal/EntryCard";
import MoodCheckIn from "../components/journal/MoodCheckIn";
import { useAuth } from "../context/AuthContext";

// Weekly report card component
const WeeklyReportCard = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [hasData, setHasData] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await axiosInstance.get("/progress/report");
        setHasData(res.data.hasData);
        setReport(res.data.report);
      } catch (err) {
        console.error("Failed to fetch weekly report:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, []);

  if (loading)
    return (
      <div
        className="rounded-2xl p-5 mb-6 skeleton"
        style={{ height: "80px" }}
      />
    );

  if (!hasData || !report) return null;

  return (
    <div
      className="rounded-2xl mb-6 overflow-hidden animate-fade-up"
      style={{ backgroundColor: "#2C4A35", border: "1.5px solid #2C4A35" }}
    >
      <div
        className="px-5 py-4 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-lg">📋</span>
            <div>
              <p
                className="text-xs font-medium tracking-wide uppercase mb-0.5"
                style={{ color: "#7FAD8A" }}
              >
                Your Weekly Reflection
              </p>
              <p
                className="text-sm font-serif italic"
                style={{ color: "#FFFFFF" }}
              >
                "{report.headline}"
              </p>
            </div>
          </div>
          <span
            className="text-lg transition-transform duration-300 flex-shrink-0"
            style={{
              color: "#7FAD8A",
              transform: expanded ? "rotate(180deg)" : "rotate(0deg)",
              display: "inline-block",
            }}
          >
            ↓
          </span>
        </div>
      </div>

      {expanded && (
        <div
          className="px-5 pb-5 space-y-3"
          style={{ borderTop: "1px solid #3D5A47" }}
        >
          <p
            className="text-sm leading-relaxed pt-4"
            style={{ color: "#C8DFD0" }}
          >
            {report.summary}
          </p>
          <div
            className="rounded-xl p-3"
            style={{ backgroundColor: "#3D5A47" }}
          >
            <p
              className="text-xs font-medium mb-1"
              style={{ color: "#7FAD8A" }}
            >
              ✨ This week's highlight
            </p>
            <p className="text-sm" style={{ color: "#FFFFFF" }}>
              {report.highlight}
            </p>
          </div>
          <div
            className="rounded-xl p-3"
            style={{ backgroundColor: "#3D5A47" }}
          >
            <p
              className="text-xs font-medium mb-1"
              style={{ color: "#7FAD8A" }}
            >
              🌱 For next week
            </p>
            <p className="text-sm" style={{ color: "#FFFFFF" }}>
              {report.suggestion}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

// Milestone badges component
const MilestoneBadges = ({ milestones }) => {
  if (!milestones || milestones.length === 0) return null;

  return (
    <div className="mb-6 animate-fade-up delay-100">
      <p
        className="text-xs font-medium tracking-wide uppercase mb-3"
        style={{ color: "#B0A8A0" }}
      >
        Your Milestones
      </p>
      <div className="flex flex-wrap gap-2">
        {milestones.map((m, i) => (
          <span
            key={i}
            className="px-3 py-1.5 rounded-full text-xs font-medium"
            style={{
              backgroundColor: "#EDF4EF",
              color: "#2C4A35",
              border: "1px solid #C8DFD0",
            }}
          >
            {m.label}
          </span>
        ))}
      </div>
    </div>
  );
};

const DashboardPage = () => {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [entriesRes, progressRes] = await Promise.all([
          axiosInstance.get("/journal"),
          axiosInstance.get("/progress"),
        ]);
        setEntries(entriesRes.data.entries);
        setProgress(progressRes.data);
      } catch (err) {
        console.error("Failed to fetch dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Delete this entry? This cannot be undone.",
    );
    if (!confirmed) return;
    try {
      await axiosInstance.delete(`/journal/${id}`);
      setEntries(entries.filter((entry) => entry._id !== id));
    } catch (err) {
      console.error("Failed to delete:", err);
    }
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 17) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F7F3EE" }}>
      <Navbar2 />

      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Greeting */}
        <div className="mb-8 animate-fade-up">
          <h1 className="font-serif text-3xl mb-1" style={{ color: "#2C4A35" }}>
            {getGreeting()}, {user?.name?.split(" ")[0]}
          </h1>
          <p className="text-sm" style={{ color: "#8A8078" }}>
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>

        {/* Mood Check-in Widget */}
        <MoodCheckIn />

        {/* Weekly Report */}
        <WeeklyReportCard />

        {/* Stats row */}
        {entries.length > 0 && (
          <div className="grid grid-cols-3 gap-4 mb-6 animate-fade-up delay-100">
            {[
              {
                label: "Entries",
                value: progress?.totalEntries ?? entries.length,
              },
              {
                label: "Words written",
                value: (progress?.totalWords ?? 0).toLocaleString(),
              },
              {
                label: "Journal streak",
                value: `${progress?.streak ?? 0} days`,
                highlight: progress?.streak >= 3,
              },
            ].map((stat, i) => (
              <div
                key={i}
                className="rounded-2xl p-4 text-center"
                style={{
                  backgroundColor: "#FFFFFF",
                  border: "1.5px solid #EAE4DC",
                  borderTop: `3px solid ${stat.highlight ? "#E67E22" : "#2C4A35"}`,
                }}
              >
                <p
                  className="font-serif text-2xl font-medium mb-1"
                  style={{ color: stat.highlight ? "#E67E22" : "#2C4A35" }}
                >
                  {stat.value}
                </p>
                <p className="text-xs" style={{ color: "#8A8078" }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Milestone badges */}
        {progress?.milestones?.length > 0 && (
          <MilestoneBadges milestones={progress.milestones} />
        )}

        {/* Section header */}
        {entries.length > 0 && (
          <div className="flex items-center justify-between mb-5 animate-fade-up delay-200">
            <h2 className="font-serif text-lg" style={{ color: "#2C4A35" }}>
              Your Entries
            </h2>
            <span className="text-xs" style={{ color: "#B0A8A0" }}>
              Most recent first
            </span>
          </div>
        )}

        {/* Loading skeletons */}
        {loading && (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="rounded-2xl h-32 skeleton" />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && entries.length === 0 && (
          <div className="text-center py-16 animate-fade-up">
            <div className="text-5xl mb-4 animate-float">📓</div>
            <h3
              className="font-serif text-xl mb-2"
              style={{ color: "#2C4A35" }}
            >
              Your journal awaits
            </h3>
            <p
              className="text-sm mb-8 max-w-xs mx-auto"
              style={{ color: "#8A8078" }}
            >
              Every journey starts with a single word. What's on your mind
              today?
            </p>
            <button
              onClick={() => navigate("/journal/new")}
              className="px-6 py-3 rounded-xl text-sm font-medium transition-all duration-200"
              style={{ backgroundColor: "#2C4A35", color: "#FFFFFF" }}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#3D5A47")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#2C4A35")}
            >
              Write your first entry
            </button>
          </div>
        )}

        {/* Entry list */}
        {!loading && entries.length > 0 && (
          <div className="space-y-3">
            {entries.map((entry, index) => (
              <EntryCard
                key={entry._id}
                entry={entry}
                onDelete={handleDelete}
                index={index}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
