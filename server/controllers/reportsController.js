import Asset from '../model/Asset.js';
import User from '../model/User.js';
import { Parser } from 'json2csv';

export const assetSummary = async (req, res) => {
  try {
    const total = await Asset.countDocuments();
    const statusCounts = await Asset.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);
    res.json({ success: true, total, statusCounts });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch summary', error: err.message });
  }
};

export const assetUsage = async (req, res) => {
  try {
    const usage = await Asset.aggregate([
      { $match: { assignedTo: { $ne: null } } },
      { $group: { _id: '$assignedTo', count: { $sum: 1 } } },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'user' } }
    ]);
    res.json({ success: true, usage });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch usage', error: err.message });
  }
};

export const exportAssets = async (req, res) => {
  try {
    const assets = await Asset.find().lean();
    const fields = ['_id', 'name', 'category', 'model', 'status', 'assignedTo', 'assignedToName', 'assignedDate', 'createdAt', 'updatedAt'];
    const parser = new Parser({ fields });
    const csv = parser.parse(assets);
    res.header('Content-Type', 'text/csv');
    res.attachment('assets.csv');
    res.send(csv);
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to export assets', error: err.message });
  }
};
