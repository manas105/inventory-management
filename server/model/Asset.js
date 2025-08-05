import mongoose from 'mongoose';

const assetSchema = new mongoose.Schema({
  name: { type: String, required: true },
  model: { type: String },
  category: { type: String },
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  assignedToName: { type: String },
  assignedDate: { type: Date },
  status: { type: String, enum: ['Available', 'Assigned', 'Under Maintenance'], default: 'Available' },
  requestId: { type: mongoose.Schema.Types.ObjectId, ref: 'Request' }
}, { timestamps: true });

const Asset = mongoose.model('Asset', assetSchema);
export default Asset;
