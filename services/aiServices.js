const { GoogleGenAI } = require("@google/genai");
const Bottleneck = require("bottleneck");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

// Configure the limiter
// minTime: 2000 means wait 2 seconds between each request
// maxConcurrent: 1 means only process one article at a time
const limiter = new Bottleneck({
  minTime: 2000,
  maxConcurrent: 1
});

// We wrap your core AI logic
const performImprovement = async (title, content) => {
  const result = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: `Rewrite this article and suggest a title in JSON: { "improvedContent": "", "suggestedTitle": "" }. Title: ${title} Content: ${content}`,
    config: { responseMimeType: "application/json" }
  });
  return JSON.parse(result.text);
};

// This is the function you export
exports.improveArticle = async (title, content) => {
  // schedule() adds the task to the queue and waits for its turn
  return limiter.schedule(() => performImprovement(title, content));
};

exports.generateSummary = async (content) => {
  return limiter.schedule(async () => {
    const result = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: `Summarize:\n${content}`
    });
    return result.text;
  });
};

exports.chatWithAI = async (prompt) => {
  return limiter.schedule(async () => {
    const result = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt
    });
    return result.text;
  });
};