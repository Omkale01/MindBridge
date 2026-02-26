import { useNavigate } from "react-router-dom";

const moodConfig = {
  great: { emoji: "✨", color: "#E8F5E9", text: "#2E7D32" },
  good: { emoji: "🙂", color: "#E8F5E9", text: "#388E3C" },
  okay: { emoji: "😐", color: "#FFF8E1", text: "#F57F17" },
  low: { emoji: "😔", color: "#FFF3E0", text: "#E65100" },
  difficult: { emoji: "😢", color: "#FCE4EC", text: "#C62828" },
};

const EntryCard = ({ entry, onDelete, index = 0 }) => {
  const navigate = useNavigate();
  const mood = moodConfig[entry.mood] || moodConfig.okay;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "short",
      month: "long",
      day: "numeric",
    });
  };

  const getPreview = (content) => {
    return content.length > 130 ? content.substring(0, 130) + "..." : content;
  };

  return (
    <div
      className="animate-fade-up"
      style={{ opacity: 0, animationDelay: `${index * 80}ms` }}
    >
      <div
        onClick={() => navigate(`/journal/${entry._id}`)}
        className="group rounded-2xl p-5 cursor-pointer transition-all duration-300"
        style={{
          backgroundColor: "#FFFFFF",
          border: "1.5px solid #EAE4DC",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = "#3D5A47";
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 8px 24px rgba(44, 74, 53, 0.08)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = "#EAE4DC";
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            {/* Mood badge + title */}
            <div className="flex items-center gap-2 mb-2.5">
              <span
                className="text-xs px-2 py-0.5 rounded-full font-medium"
                style={{ backgroundColor: mood.color, color: mood.text }}
              >
                {mood.emoji} {entry.mood}
              </span>
            </div>

            <h3
              className="font-serif font-medium mb-2 truncate"
              style={{ color: "#2C2420", fontSize: "1rem" }}
            >
              {entry.title}
            </h3>

            <p
              className="text-sm leading-relaxed mb-3"
              style={{ color: "#8A8078" }}
            >
              {getPreview(entry.content)}
            </p>

            <div
              className="flex items-center gap-3 text-xs"
              style={{ color: "#B0A8A0" }}
            >
              <span>{formatDate(entry.createdAt)}</span>
              <span>·</span>
              <span>{entry.wordCount} words</span>
            </div>
          </div>

          {/* Delete */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(entry._id);
            }}
            className="opacity-0 group-hover:opacity-100 transition-opacity 
                     text-xl leading-none flex-shrink-0 mt-1 w-7 h-7 
                     flex items-center justify-center rounded-lg"
            style={{ color: "#C0B8B0" }}
            onMouseEnter={(e) => {
              e.target.style.color = "#E53E3E";
              e.target.style.backgroundColor = "#FFF5F5";
            }}
            onMouseLeave={(e) => {
              e.target.style.color = "#C0B8B0";
              e.target.style.backgroundColor = "transparent";
            }}
            title="Delete entry"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
};

export default EntryCard;
