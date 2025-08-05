import asyncHandler from 'express-async-handler';
import Request from '../model/Request.js';
import User from '../model/User.js';
import Asset from '../model/Asset.js';

// @desc    Create a new request
// @route   POST /api/requests
// @access  Private
export const createRequest = asyncHandler(async (req, res) => {
  const { assetName, requestType, description, priority } = req.body;

  const request = await Request.create({
    assetName,
    requester: req.user._id,
    requesterName: req.user.name,
    requestType,
    description,
    priority,
    status: 'Pending'
  });

  if (request) {
    res.status(201).json(request);
  } else {
    res.status(400);
    throw new Error('Invalid request data');
  }
});

// @desc    Get all requests (for admin)
// @route   GET /api/requests
// @access  Private/Admin
export const getRequests = asyncHandler(async (req, res) => {
  const requests = await Request.find({})
    .sort({ createdAt: -1 })
    .populate('requester', 'name email')
    .populate('assignedTo', 'name');
  
  res.json(requests);
});

// @desc    Get user's requests
// @route   GET /api/requests/my-requests
// @access  Private
export const getMyRequests = asyncHandler(async (req, res) => {
  const requests = await Request.find({ requester: req.user._id })
    .sort({ createdAt: -1 });
  
  res.json(requests);
});

// @desc    Update request status
// @route   PUT /api/requests/:id/status
// @access  Private/Admin
export const updateRequestStatus = asyncHandler(async (req, res) => {
  const { status, notes } = req.body;
  
  const request = await Request.findById(req.params.id);
  
  if (!request) {
    res.status(404);
    throw new Error('Request not found');
  }
  
  request.status = status || request.status;

  if (notes) {
    request.notes.push({
      text: notes,
      createdBy: req.user._id
    });
  }

  // If approving, create Asset if not already present
  let asset = null;
  if (status === 'Approved') {
    asset = await Asset.findOne({ requestId: request._id });
    if (!asset) {
      asset = await Asset.create({
        name: request.assetName,
        category: request.requestType,
        assignedTo: request.requester,
        assignedToName: request.requesterName,
        assignedDate: new Date(),
        status: 'Assigned',
        requestId: request._id
      });
    } else {
      // If asset exists, update assignment
      asset.assignedTo = request.requester;
      asset.assignedToName = request.requesterName;
      asset.assignedDate = new Date();
      asset.status = 'Assigned';
      await asset.save();
    }
  }

  const updatedRequest = await request.save();

  res.json({
    _id: updatedRequest._id,
    status: updatedRequest.status,
    notes: updatedRequest.notes,
    asset: asset
  });
});

// @desc    Assign request to admin
// @route   PUT /api/requests/:id/assign
// @access  Private/Admin
export const assignRequest = asyncHandler(async (req, res) => {
  const { adminId } = req.body;

  const admin = await User.findById(adminId);

  if (!admin || admin.role !== 'admin') {
    res.status(400);
    throw new Error('Invalid admin user');
  }

  const request = await Request.findById(req.params.id);

  if (!request) {
    res.status(404);
    throw new Error('Request not found');
  }

  request.assignedTo = admin._id;
  request.status = 'In Progress';

  // Create Asset for this request if not already created
  let asset = await Asset.findOne({ requestId: request._id });
  if (!asset) {
    asset = await Asset.create({
      name: request.assetName,
      category: request.requestType,
      assignedTo: request.requester,
      assignedToName: request.requesterName,
      assignedDate: new Date(),
      status: 'Assigned',
      requestId: request._id
    });
  } else {
    // If asset exists, update assignment
    asset.assignedTo = request.requester;
    asset.assignedToName = request.requesterName;
    asset.assignedDate = new Date();
    asset.status = 'Assigned';
    await asset.save();
  }

  const updatedRequest = await request.save();

  res.json({
    _id: updatedRequest._id,
    assignedTo: updatedRequest.assignedTo,
    status: updatedRequest.status,
    asset: asset
  });
});

export default {
  createRequest,
  getRequests,
  getMyRequests,
  updateRequestStatus,
  assignRequest
};
