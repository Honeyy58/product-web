const { Visitor, DailyStat } = require('../models/Visitor');

exports.track = async (req, res) => {
  try {
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
    const userAgent = req.headers['user-agent'] || '';
    const { page = '/' } = req.body;

    const today = new Date().toISOString().split('T')[0];

    await Visitor.create({ ip, userAgent, page });

    let stat = await DailyStat.findOne({ date: today });
    if (!stat) {
      stat = new DailyStat({ date: today, visits: 0, pageViews: 0 });
    }
    stat.visits += 1;
    stat.pageViews += 1;
    await stat.save();

    res.json({ tracked: true });
  } catch (err) {
    res.status(500).json({ error: 'Tracking failed' });
  }
};

exports.getStats = async (req, res) => {
  try {
    const totalVisits = await Visitor.countDocuments();
    const last30Days = await DailyStat.find().sort({ date: -1 }).limit(30);
    const recentPages = await Visitor.aggregate([
      { $group: { _id: '$page', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]);
    res.json({ totalVisits, last30Days: last30Days.reverse(), recentPages });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
};
