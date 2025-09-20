const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// Root route (optional)
app.get('/', (req, res) => {
  res.send('Betlytics backend is live!');
});

// AI Picks route
const aiRoutes = require('./routes/aiPicks');
app.use('/api/ai-picks', aiRoutes);
const oddsRoutes = require('./routes/odds');
app.use('/api/odds', oddsRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
