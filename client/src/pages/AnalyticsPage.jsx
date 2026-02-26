import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../lib/axios";
import Navbar2 from "../components/layout/Navbar2";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const moodScore = {
  difficult: 1,
  low: 2,
  okay: 3,
  good: 4,
  great: 5,
};

const moodConfig = {
  great: { emoji: "😄", color: "#2E7D32" },
  good: { emoji: "🙂", color: "#388E3C" },
  okay: { emoji: "😐", color: "#F57F17" },
  low: { emoji: "😔", color: "#E65100" },
  difficult: { emoji: "😢", color: "#C62828" },
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const score = payload[0].value;
    const moodName = Object.keys(moodScore).find((k) => moodScore[k] === score);
    const mood = moodConfig[moodName];
    return (
      <div
        className="rounded-xl px-4 py-3 shadow-lg"
        style={{ backgroundColor: "#FFFFFF", border: "1.5px solid #EAE4DC" }}
      >
        <p className="text-xs mb-1" style={{ color: "#B0A8A0" }}>
          {label}
        </p>
        <p className="text-sm font-medium" style={{ color: "#2C4A35" }}>
          {mood?.emoji} {moodName}
        </p>
      </div>
    );
  }
  return null;
};

const AnalyticsPage = () => {
  const [moodHistory, setMoodHistory] = useState([]);
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [moodRes, journalRes] = await Promise.all([
          axiosInstance.get("/mood/history"),
          axiosInstance.get("/journal"),
        ]);
        setMoodHistory(moodRes.data.history);
        setEntries(journalRes.data.entries);
      } catch (err) {
        console.error("Failed to fetch analytics:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const chartData = [...moodHistory].reverse().map((item) => ({
    date: new Date(item.date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    }),
    score: moodScore[item.mood],
    mood: item.mood,
  }));

  const moodFrequency = moodHistory.reduce((acc, item) => {
    acc[item.mood] = (acc[item.mood] || 0) + 1;
    return acc;
  }, {});

  const avgScore = moodHistory.length
    ? (
        moodHistory.reduce((sum, item) => sum + moodScore[item.mood], 0) /
        moodHistory.length
      ).toFixed(1)
    : 0;

  const avgMoodLabel = () => {
    if (avgScore >= 4.5) return "Excellent";
    if (avgScore >= 3.5) return "Good";
    if (avgScore >= 2.5) return "Moderate";
    if (avgScore >= 1.5) return "Low";
    return "Difficult";
  };

  const getStreak = () => {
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

  const totalWords = entries.reduce((sum, e) => sum + (e.wordCount || 0), 0);

  if (loading)
    return (
      <div className="min-h-screen" style={{ backgroundColor: "#F7F3EE" }}>
        <Navbar2 />
        <div className="flex items-center justify-center h-[80vh]">
          <div className="text-center">
            <div className="text-3xl mb-3 animate-float">📊</div>
            <p className="text-sm" style={{ color: "#8A8078" }}>
              Loading your insights...
            </p>
          </div>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F7F3EE" }}>
      <Navbar2 />

      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="mb-10 animate-fade-up">
          <h1 className="font-serif text-3xl mb-1" style={{ color: "#2C4A35" }}>
            Your Insights
          </h1>
          <p className="text-sm" style={{ color: "#8A8078" }}>
            Last 30 days of emotional patterns
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 animate-fade-up delay-100">
          {[
            { label: "Check-ins", value: moodHistory.length, icon: "🗓️" },
            { label: "Avg Mood", value: avgMoodLabel(), icon: "💭" },
            {
              label: "Journal Streak",
              value: `${getStreak()} days`,
              icon: "🔥",
            },
            {
              label: "Words Written",
              value: totalWords.toLocaleString(),
              icon: "✍️",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="rounded-2xl p-4 text-center"
              style={{
                backgroundColor: "#FFFFFF",
                border: "1.5px solid #EAE4DC",
                borderTop: "3px solid #2C4A35",
              }}
            >
              <p className="text-2xl mb-1">{stat.icon}</p>
              <p
                className="font-serif text-lg font-medium"
                style={{ color: "#2C4A35" }}
              >
                {stat.value}
              </p>
              <p className="text-xs mt-0.5" style={{ color: "#8A8078" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Mood chart */}
        {chartData.length > 0 ? (
          <div
            className="rounded-2xl p-6 mb-6 animate-fade-up delay-200"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #EAE4DC",
            }}
          >
            <h2
              className="font-serif text-lg mb-6"
              style={{ color: "#2C4A35" }}
            >
              Mood Over Time
            </h2>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F0EBE3" />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: "#B0A8A0" }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  domain={[1, 5]}
                  ticks={[1, 2, 3, 4, 5]}
                  tickFormatter={(val) => {
                    const labels = {
                      1: "😢",
                      2: "😔",
                      3: "😐",
                      4: "🙂",
                      5: "😄",
                    };
                    return labels[val] || "";
                  }}
                  tick={{ fontSize: 14 }}
                  tickLine={false}
                  axisLine={false}
                  width={35}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#2C4A35"
                  strokeWidth={2.5}
                  dot={{ fill: "#2C4A35", strokeWidth: 0, r: 4 }}
                  activeDot={{ r: 6, fill: "#3D5A47" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div
            className="rounded-2xl p-8 mb-6 text-center animate-fade-up delay-200"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #EAE4DC",
            }}
          >
            <p className="text-3xl mb-3">📊</p>
            <p className="text-sm" style={{ color: "#8A8078" }}>
              No mood data yet. Start checking in daily to see your patterns.
            </p>
          </div>
        )}

        {/* Mood frequency breakdown */}
        {Object.keys(moodFrequency).length > 0 && (
          <div
            className="rounded-2xl p-6 mb-6 animate-fade-up delay-300"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #EAE4DC",
            }}
          >
            <h2
              className="font-serif text-lg mb-5"
              style={{ color: "#2C4A35" }}
            >
              Mood Breakdown
            </h2>
            <div className="space-y-3">
              {Object.entries(moodFrequency)
                .sort((a, b) => b[1] - a[1])
                .map(([mood, count]) => {
                  const percentage = Math.round(
                    (count / moodHistory.length) * 100,
                  );
                  const config = moodConfig[mood];
                  return (
                    <div key={mood}>
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                          <span>{config.emoji}</span>
                          <span
                            className="text-sm capitalize"
                            style={{ color: "#4A4540" }}
                          >
                            {mood}
                          </span>
                        </div>
                        <span className="text-xs" style={{ color: "#B0A8A0" }}>
                          {count} {count === 1 ? "day" : "days"} · {percentage}%
                        </span>
                      </div>
                      <div
                        className="h-2 rounded-full overflow-hidden"
                        style={{ backgroundColor: "#F0EBE3" }}
                      >
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{
                            width: `${percentage}%`,
                            backgroundColor: config.color,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* Recent journal entries */}
        {entries.length > 0 && (
          <div
            className="rounded-2xl p-6 animate-fade-up delay-400"
            style={{
              backgroundColor: "#FFFFFF",
              border: "1.5px solid #EAE4DC",
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-serif text-lg" style={{ color: "#2C4A35" }}>
                Journal Activity
              </h2>
              <button
                onClick={() => navigate("/dashboard")}
                className="text-xs transition-colors"
                style={{ color: "#7C9885" }}
                onMouseEnter={(e) => (e.target.style.color = "#2C4A35")}
                onMouseLeave={(e) => (e.target.style.color = "#7C9885")}
              >
                View all →
              </button>
            </div>
            <div className="space-y-2">
              {entries.slice(0, 3).map((entry) => (
                <div
                  key={entry._id}
                  onClick={() => navigate(`/journal/${entry._id}`)}
                  className="flex items-center justify-between py-2 cursor-pointer rounded-lg px-2 transition-colors"
                  style={{ borderBottom: "1px solid #F0EBE3" }}
                  onMouseEnter={(e) =>
                    (e.currentTarget.style.backgroundColor = "#F7F3EE")
                  }
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.backgroundColor = "transparent")
                  }
                >
                  <div className="flex items-center gap-3">
                    <span>{moodConfig[entry.mood]?.emoji || "📓"}</span>
                    <span
                      className="text-sm font-medium truncate max-w-xs"
                      style={{ color: "#3A3330" }}
                    >
                      {entry.title}
                    </span>
                  </div>
                  <span
                    className="text-xs flex-shrink-0"
                    style={{ color: "#B0A8A0" }}
                  >
                    {new Date(entry.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="h-10" />
      </div>
    </div>
  );
};

export default AnalyticsPage;
