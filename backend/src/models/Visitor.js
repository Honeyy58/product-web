const mongoose = require('mongoose');

const VisitorSchema = new mongoose.Schema({
  ip: { type: String },
  userAgent: { type: String },
  page: { type: String, default: '/' },
  country: { type: String, default: 'Unknown' },
  date: { type: Date, default: Date.now },
});

const DailyStatSchema = new mongoose.Schema({
  date: { type: String, required: true, unique: true },
  visits: { type: Number, default: 0 },
  uniqueVisitors: { type: Number, default: 0 },
  pageViews: { type: Number, default: 0 },
}, { timestamps: true });

const Visitor = mongoose.model('Visitor', VisitorSchema);
const DailyStat = mongoose.model('DailyStat', DailyStatSchema);

module.exports = { Visitor, DailyStat };
