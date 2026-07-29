const express = require('express');
const router = express.Router();
const { generateStudyMaterial } = require('../services/llm');

router.post('/generate', async (req, res) => {
  const { topic } = req.body;

  if (!topic || typeof topic !== 'string' || topic.trim().length === 0) {
    return res.status(400).json({ error: 'A valid topic is required.' });
  }

  try {
    const studyMaterial = await generateStudyMaterial(topic);
    return res.status(200).json(studyMaterial);
  } catch (error) {
    console.error('Error generating study material:', error.message);
    
    // Check if it's a known error type
    if (error.message.includes('AI returned malformed JSON') || error.message.includes('empty response')) {
      return res.status(502).json({ error: 'AI returned an invalid response. Please try again.' });
    }

    return res.status(500).json({ error: 'An unexpected error occurred while generating content.' });
  }
});

module.exports = router;
