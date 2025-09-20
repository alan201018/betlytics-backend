const getOdds = async (req, res) => {
  const odds = [
    {
      sport: 'NFL',
      match: 'Chiefs vs Eagles',
      market: 'Moneyline',
      odds: {
        Chiefs: 1.85,
        Eagles: 2.10
      }
    },
    {
      sport: 'Premier League',
      match: 'Man City vs Arsenal',
      market: 'Over/Under 2.5 Goals',
      odds: {
        Over: 1.95,
        Under: 1.80
      }
    }
  ];
  res.json(odds);
};

module.exports = { getOdds };
