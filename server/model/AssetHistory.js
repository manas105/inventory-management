import mongoose from 'mongoose';

const assetHistorySchema = new mongoose.Schema({
  assetId: { type: mongoose.Schema.Types.ObjectId, ref: 'Asset', required: true },
  changedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  changeType: { type: String, enum: ['create', 'update', 'delete', 'assign', 'status'], required: true },
  changeDetail: { type: String },
  prevValue: { type: mongoose.Schema.Types.Mixed },
  newValue: { type: mongoose.Schema.Types.Mixed },
  changedAt: { type: Date, default: Date.now }
});

const AssetHistory = mongoose.model('AssetHistory', assetHistorySchema);
export default AssetHistory;
