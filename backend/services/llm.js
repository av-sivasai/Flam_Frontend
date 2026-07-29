const { GoogleGenAI } = require('@google/genai');

// Initialize the Google Gen AI SDK
// It automatically picks up the GEMINI_API_KEY from environment variables
let ai = null;

function getAI() {
  if (!ai) {
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return ai;
}

/**
 * Generates study materials based on a given topic.
 * @param {string} topic The topic to generate material for.
 * @returns {Promise<object>} Parsed JSON containing flashcards and quiz.
 */
async function generateStudyMaterial(topic) {
  const aiClient = getAI();
  if (!aiClient) {
    throw new Error("AI service is not initialized. Please check API key.");
  }

  const systemPrompt = `You are an API. Return ONLY valid JSON.
Generate:
5 flashcards
5 MCQ quiz questions.

Return EXACTLY this schema:
{
  "flashcards":[
     {
        "question":"",
        "answer":""
     }
  ],
  "quiz":[
     {
        "question":"",
        "options":["","","",""],
        "correctIndex":0
     }
  ]
}

Do not wrap in markdown.
Do not include explanations.
Return JSON only.`;

  const model = 'gemini-2.5-flash';

  const response = await aiClient.models.generateContent({
    model: model,
    contents: topic,
    config: {
      systemInstruction: systemPrompt,
      responseMimeType: "application/json",
    }
  });

  const rawText = response.text;
  
  if (!rawText) {
    throw new Error("Received empty response from AI.");
  }

  try {
    // Attempt to parse the response. Even with responseMimeType="application/json", 
    // it's good practice to parse it safely.
    const jsonResponse = JSON.parse(rawText.trim());
    return jsonResponse;
  } catch (error) {
    console.error("Failed to parse AI response as JSON:", rawText);
    throw new Error("AI returned malformed JSON.");
  }
}

module.exports = {
  generateStudyMaterial
};
