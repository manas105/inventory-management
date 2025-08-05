import asyncHandler from 'express-async-handler';
import Asset from '../model/Asset.js';

// @desc    Create a new asset
// @route   POST /api/assets
// @access  Private/Admin
export const createAsset = asyncHandler(async (req, res) => {
  const { name, category, model, status, assignedTo, assignedToName } = req.body;

  let assignedToFinal = assignedTo;
  let assignedToNameFinal = assignedToName;

  // If assignedTo is a non-empty string but not a valid ObjectId, treat it as a name
  if (assignedTo && typeof assignedTo === 'string' && !assignedTo.match(/^[0-9a-fA-F]{24}$/)) {
    assignedToNameFinal = assignedTo;
    assignedToFinal = undefined;
  }

  const asset = new Asset({
    name,
    category,
    model,
    status: status || 'Available',
    assignedTo: assignedToFinal || undefined,
    assignedToName: assignedToNameFinal || undefined,
    assignedDate: assignedToFinal ? new Date() : undefined
  });
  await asset.save();
  res.status(201).json(asset);
});

// @desc    Get all assets (admin)
// @route   GET /api/assets
// @access  Private/Admin
export const getAssets = asyncHandler(async (req, res) => {
  const assets = await Asset.find({})
    .sort({ createdAt: -1 })
    .populate('assignedTo', 'name email');
  res.json(assets);
});

// @desc    Get assets assigned to the logged-in user
// @route   GET /api/assets/my-assets
// @access  Private
export const getUserAssets = asyncHandler(async (req, res) => {
  const assets = await Asset.find({ assignedTo: req.user._id })
    .sort({ createdAt: -1 });
  res.json(assets);
});

// @desc    Update asset by ID
// @route   PUT /api/assets/:id
// @access  Private/Admin
export const updateAsset = asyncHandler(async (req, res) => {
  const asset = await Asset.findById(req.params.id);
  if (!asset) {
    res.status(404);
    throw new Error('Asset not found');
  }
  Object.assign(asset, req.body);
  // Save previous asset for history
  const prevAsset = asset.toObject();
  await asset.save();
  // Log update to AssetHistory
  try {
    const AssetHistory = (await import('../model/AssetHistory.js')).default;
    await AssetHistory.create({
      assetId: asset._id,
      changedBy: req.user._id,
      changeType: 'update',
      changeDetail: 'Asset updated',
      prevValue: prevAsset,
      newValue: asset.toObject(),
    });
  } catch (e) { console.error('AssetHistory logging failed:', e); }
  res.json(asset);
});

// @desc    Delete asset by ID
// @route   DELETE /api/assets/:id
// @access  Private/Admin
export const deleteAsset = asyncHandler(async (req, res) => {
  const asset = await Asset.findById(req.params.id);
  if (!asset) {
    res.status(404);
    throw new Error('Asset not found');
  }
  // Log delete to AssetHistory
  try {
    const AssetHistory = (await import('../model/AssetHistory.js')).default;
    await AssetHistory.create({
      assetId: asset._id,
      changedBy: req.user._id,
      changeType: 'delete',
      changeDetail: 'Asset deleted',
      prevValue: asset.toObject(),
      newValue: null,
    });
  } catch (e) { console.error('AssetHistory logging failed:', e); }
  await asset.deleteOne();
  res.json({ message: 'Asset deleted' });
});
