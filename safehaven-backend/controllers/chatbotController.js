const axios = require('axios');

exports.chatbotReply = async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  try {
    // Forward the full prompt message to the Python chatbot service
    const response = await axios.post('http://localhost:8000/reply', { message });
    const reply = response.data.reply;
    res.json({ reply });
  } catch (error) {
    console.error('Error in chatbotReply:', error);
    res.status(500).json({ error: 'Failed to get chatbot reply' });
  }
};
