import AssetHistory from '../model/AssetHistory.js';

export const getAssetHistory = async (req, res) => {
  try {
    const { id } = req.params;
    const history = await AssetHistory.find({ assetId: id }).sort({ changedAt: -1 }).populate('changedBy', 'name email');
    res.json({ success: true, history });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch asset history', error: err.message });
  }
};
