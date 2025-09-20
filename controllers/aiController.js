const getAIPicks = async (req, res) => {
  const picks = [
    {
      sport: 'Premier League',
      player: 'Erling Haaland',
      bet: 'Anytime Goal',
      confidence: 0.87
    },
    {
      sport: 'NBA',
      player: 'LeBron James',
      bet: 'Over 25.5 Points',
      confidence: 0.81
    }
  ];
  res.json(picks);
};

module.exports = { getAIPicks };
