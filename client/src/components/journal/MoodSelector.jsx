const moods = [
  { value: "great", emoji: "😄", label: "Great" },
  { value: "good", emoji: "🙂", label: "Good" },
  { value: "okay", emoji: "😐", label: "Okay" },
  { value: "low", emoji: "😔", label: "Low" },
  { value: "difficult", emoji: "😢", label: "Difficult" },
];

const MoodSelector = ({ selected, onChange }) => {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-[#7C9885] mr-1">How are you feeling?</span>
      {moods.map((mood) => (
        <button
          key={mood.value}
          onClick={() => onChange(mood.value)}
          title={mood.label}
          className={`flex flex-col items-center px-3 py-2 rounded-lg 
                     text-sm transition-all border
                     ${
                       selected === mood.value
                         ? "bg-[#EDF4EF] border-[#7C9885] scale-110"
                         : "bg-white border-[#E8E0D5] hover:border-[#7C9885]"
                     }`}
        >
          <span className="text-lg">{mood.emoji}</span>
          <span className="text-xs text-[#7C9885] mt-0.5">{mood.label}</span>
        </button>
      ))}
    </div>
  );
};

export default MoodSelector;
