const { GoogleGenAI } = require('@google/genai');

const generateItinerary = async (req, res) => {
  try {
    const { destination, days, style, interests, mood, energyLevel, budget } = req.body;

    // Use Gemini model
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const prompt = `You are WanderAI, an expert travel planner. You must respond ONLY with valid strict JSON, no markdown formatting (like \`\`\`json), no explanation.

Generate a detailed day-by-day travel itinerary for a trip to ${destination} for ${days} days.

User Profile:
- Travel Style: ${style}
- Interests: ${interests.join(', ')}
- Mood: ${mood}
- Energy Level: ${energyLevel}
- Total Budget: ${budget} (assume INR)

Rules:
- If energy is 'relaxed': 2-3 activities per day
- If energy is 'balanced': 4-5 activities per day
- If energy is 'packed': 6-7 activities per day
- Prioritize ${interests.join(', ')} type places
- Distribute budget: 35% hotel, 25% food, 20% transport, 20% activities
- All costs must be numeric values in INR.

Return this exact JSON structure:
{
  "title": "string",
  "destination": "string",
  "summary": "string",
  "budgetBreakdown": { "hotel": 0, "food": 0, "transport": 0, "activities": 0 },
  "itinerary": [
    {
      "day": 1,
      "theme": "string",
      "activities": [
        {
          "time": "string",
          "name": "string",
          "category": "string",
          "description": "string",
          "estimatedCost": 0,
          "lat": 0,
          "lng": 0,
          "duration": "string",
          "tips": "string"
        }
      ]
    }
  ],
  "packingList": ["string"],
  "localTips": ["string"]
}`;

    const response = await ai.models.generateContent({
        model: 'gemini-1.5-flash',
        contents: prompt
    });

    const textResponse = response.text().trim().replace(/^```json\s*/, '').replace(/```\s*$/, '');
    const jsonOutput = JSON.parse(textResponse);
    
    res.json(jsonOutput);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'AI generation failed', error: err.message });
  }
};

const chatItinerary = async (req, res) => {
  try {
    const { currentItinerary, userMessage } = req.body;
    
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const prompt = `You are WanderAI. The user has an existing itinerary: ${JSON.stringify(currentItinerary)}. 
The user says: '${userMessage}'. 
Modify the itinerary based on their request and return the complete updated itinerary in the exact same JSON format. Return ONLY valid JSON, without any markdown formatting.`;

    const response = await ai.models.generateContent({
        model: 'gemini-1.5-flash',
        contents: prompt
    });

    const textResponse = response.text().trim().replace(/^```json\s*/, '').replace(/```\s*$/, '');
    const jsonOutput = JSON.parse(textResponse);

    res.json(jsonOutput);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'AI modify failed', error: err.message });
  }
};

module.exports = {
  generateItinerary,
  chatItinerary
};
