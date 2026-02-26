import Groq from "groq-sdk";
import dotenv from "dotenv";
dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const analyzeJournalEntry = async (content, mood) => {
  const prompt = `
You are a compassionate, emotionally intelligent mental health companion. 
A user has shared a private journal entry with you. 
Read it carefully and provide a warm, thoughtful, and genuinely helpful analysis.

Their current mood: ${mood}

Journal entry:
"${content}"

Respond in this EXACT JSON format with no additional text or markdown:
{
  "emotionalTone": "A single sentence describing the dominant emotional tone of this entry",
  "keyThemes": ["theme1", "theme2", "theme3"],
  "patterns": "2-3 sentences identifying any thinking patterns, recurring feelings, or notable observations",
  "gentleReframe": "2-3 sentences offering a compassionate alternative perspective",
  "actionableSuggestion": "One specific small achievable suggestion for today",
  "affirmation": "A single warm genuine sentence of encouragement",
  "crisisDetected": false
}

Crisis detection rules — set crisisDetected to true if the entry contains ANY of:
- Mentions of suicide, suicidal thoughts, or wanting to die
- Self-harm or intentions to hurt oneself
- Expressions of feeling completely hopeless with no way out
- Statements about being a burden to others combined with hopelessness
- Any language suggesting the person may not be safe

If crisisDetected is true:
- The affirmation MUST gently encourage the person to speak to someone they trust or contact a helpline
- gentleReframe must be extra warm and validating — never dismissive
- Never use the word "crisis" in your response text

Important guidelines:
- Never be clinical or robotic
- Never minimize their feelings
- Be warm like a trusted friend not a therapist
- Keep each field concise but meaningful
`;

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 1024,
    });

    const text = completion.choices[0].message.content;
    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
    return JSON.parse(cleaned);
  } catch (error) {
    console.error("AI analysis error:", error.message);
    return {
      emotionalTone: "Reflective and thoughtful",
      keyThemes: ["self-reflection", "awareness", "growth"],
      patterns:
        "You took time to write today — that itself shows self-awareness and care for your mental wellbeing.",
      gentleReframe:
        "Every entry you write is a step toward understanding yourself better. Your thoughts and feelings are valid.",
      actionableSuggestion:
        "Take a few minutes today to do something that genuinely brings you joy, no matter how small.",
      affirmation:
        "The fact that you showed up and wrote today matters more than you know.",
      crisisDetected: false,
    };
  }
};

export const getCBTExercises = async (mood, journalContext) => {
  const prompt = `
You are a warm, knowledgeable mental health companion trained in Cognitive Behavioral Therapy techniques.
Based on a user's recent journal patterns and emotional state, suggest 3 personalized CBT exercises.

IMPORTANT: The journal patterns below are the PRIMARY signal. The current mood is secondary.
If the journal content contains themes of distress, self-harm, hopelessness, or crisis — even if 
the current mood check-in seems okay — you MUST prioritize exercises for those deeper themes.
Never suggest cheerful or positivity-focused exercises if the journal reveals serious distress.

User's current mood check-in: ${mood}

Recent journal patterns (treat this as the most important context):
${journalContext}

Choose exercises that are genuinely relevant to what this person is actually going through.
Pick from techniques like: box breathing, 5-4-3-2-1 grounding, thought records, behavioral activation,
progressive muscle relaxation, gratitude practice, cognitive restructuring, mindful observation, 
body scan, safety planning reflection, self-compassion practice, reaching out exercise.

If the journal patterns suggest crisis, self-harm, or suicidal ideation:
- Include at least one grounding exercise
- Include one exercise focused on self-compassion or reasons for living
- The description for each exercise must be extra warm and gentle
- Never be alarming or clinical

Respond in this EXACT JSON format with no additional text or markdown:
[
  {
    "title": "Exercise name",
    "category": "Breathing | Grounding | Thought Work | Movement | Mindfulness",
    "duration": "X minutes",
    "description": "One warm sentence explaining why this helps right now",
    "steps": [
      "Step 1 instruction",
      "Step 2 instruction",
      "Step 3 instruction",
      "Step 4 instruction"
    ]
  }
]

Important:
- Return exactly 3 exercises
- Steps should be clear, gentle, actionable — not clinical
- Match exercises to journal themes, not just the mood check-in
- Keep tone warm and non-alarming throughout
- Duration: 2–10 minutes
`;

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 1024,
    });

    const text = completion.choices[0].message.content;
    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
    return JSON.parse(cleaned);
  } catch (error) {
    console.error("CBT AI error:", error.message);
    return [
      {
        title: "Box Breathing",
        category: "Breathing",
        duration: "4 minutes",
        description:
          "A simple breathing technique that calms your nervous system and brings you back to the present moment.",
        steps: [
          "Find a comfortable position and close your eyes gently.",
          "Breathe in slowly through your nose for 4 counts.",
          "Hold your breath gently for 4 counts.",
          "Exhale slowly through your mouth for 4 counts, then hold for 4. Repeat 4 times.",
        ],
      },
      {
        title: "5-4-3-2-1 Grounding",
        category: "Grounding",
        duration: "3 minutes",
        description:
          "This exercise anchors you in the present by engaging all your senses, helping ease anxiety or overwhelm.",
        steps: [
          "Look around and name 5 things you can see right now.",
          "Notice 4 things you can physically feel — your feet on the floor, air on your skin.",
          "Listen carefully and identify 3 sounds in your environment.",
          "Name 2 things you can smell, then 1 thing you can taste. Take a slow breath.",
        ],
      },
      {
        title: "Self-Compassion Pause",
        category: "Mindfulness",
        duration: "5 minutes",
        description:
          "A gentle practice of turning kindness inward, especially when things feel heavy.",
        steps: [
          "Place one hand on your heart and take three slow breaths.",
          "Say to yourself: 'This is a moment of pain. Pain is a part of being human.'",
          "Ask yourself: 'What would I say to a close friend feeling this way right now?'",
          "Say those same words to yourself, slowly and with kindness.",
        ],
      },
    ];
  }
};

export const getWeeklyReportAI = async (entries, moods) => {
  const entryContext =
    entries
      .map((e) => {
        const themes =
          e.aiAnalysis?.keyThemes?.join(", ") ||
          e.analysis?.keyThemes?.join(", ") ||
          "general reflection";
        return `- Mood: ${e.mood}, Themes: ${themes}`;
      })
      .join("\n") || "No journal entries this week.";

  const moodContext =
    moods.map((m) => `- ${m.date}: ${m.mood}`).join("\n") ||
    "No mood check-ins this week.";

  const prompt = `
You are a warm, emotionally intelligent mental health companion.
Review this person's past 7 days and write them a brief, personal weekly reflection.

Journal entries this week:
${entryContext}

Daily mood check-ins this week:
${moodContext}

Respond in this EXACT JSON format with no additional text or markdown:
{
  "headline": "A short warm 5-8 word summary of their week (e.g. 'A week of quiet reflection and growth')",
  "summary": "2-3 sentences summarizing the emotional arc of their week in a warm, personal tone",
  "highlight": "One genuinely positive observation about this person's week or their self-awareness",
  "suggestion": "One gentle, specific suggestion for the week ahead based on their patterns"
}

Guidelines:
- Be personal and warm, not generic
- Never be clinical
- If the week was hard, acknowledge it honestly but gently
- Keep every field concise
`;

  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 512,
    });

    const text = completion.choices[0].message.content;
    const cleaned = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();
    return JSON.parse(cleaned);
  } catch (error) {
    console.error("Weekly report AI error:", error.message);
    return {
      headline: "A week of showing up for yourself",
      summary:
        "You took time this week to check in with yourself — that matters more than you know. Every entry and mood check-in is an act of self-care.",
      highlight:
        "You're building a habit of self-reflection that will serve you well.",
      suggestion:
        "This week, try to write even a few sentences each day — consistency matters more than length.",
    };
  }
};
