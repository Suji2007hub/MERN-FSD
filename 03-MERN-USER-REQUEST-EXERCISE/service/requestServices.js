const Request = require("../model/requestSchema");

const populateRequestUsers = (query) =>
  query
    .populate("user", "name email role")
    .populate("reviewedBy", "name email");

const createRequest = (fields) => new Request(fields).save();

const getRequestsForUser = (userId) =>
  populateRequestUsers(Request.find({ user: userId }));

const getAllRequests = () => populateRequestUsers(Request.find());

const getRequestById = (id) => Request.findById(id);

const updateRequest = async (request, fields) => {
  Object.entries(fields).forEach(([key, value]) => {
    request[key] = value;
  });
  return request.save();
};

const cancelRequest = async (request) => {
  request.status = "CANCELLED";
  return request.save();
};

const decideRequest = async (request, { status, remarks, adminId }) => {
  request.status = status;
  request.reviewedBy = adminId;
  request.reviewedAt = new Date();
  if (remarks !== undefined) {
    request.remarks = remarks;
  }
  return request.save();
};

module.exports = {
  createRequest,
  getRequestsForUser,
  getAllRequests,
  getRequestById,
  updateRequest,
  cancelRequest,
  decideRequest,
};
