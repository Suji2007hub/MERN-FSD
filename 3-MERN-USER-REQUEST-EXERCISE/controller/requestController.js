const mongoose = require("mongoose");
const httpError = require("../utils/httpError");
const {
  createRequest,
  getRequestsForUser,
  getAllRequests,
  getRequestById,
  updateRequest,
  cancelRequest,
  decideRequest,
} = require("../service/requestServices");

const editableFields = new Set(["loanType", "amount", "tenureMonths", "purpose"]);
const editableFieldsMessage =
  "Only loanType, amount, tenureMonths and purpose can be edited";

const validateRequestId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw httpError(400, "Invalid request id");
  }
};

const requirePending = (request) => {
  if (request.status !== "PENDING") {
    throw httpError(
      409,
      `Request is already ${request.status} and cannot be changed`
    );
  }
};

const requireOwnerForRead = (request, userId) => {
  if (request.user.toString() !== userId.toString()) {
    throw httpError(
      403,
      "Access denied: you can only access your own requests"
    );
  }
};

const requireOwnerForChange = (request, user) => {
  if (
    user.role !== "USER" ||
    request.user.toString() !== user._id.toString()
  ) {
    throw httpError(
      403,
      "Access denied: only the owner can edit or cancel this request"
    );
  }
};

const create = async (req, res, next) => {
  try {
    const body = req.body || {};
    const request = await createRequest({
      user: req.user._id,
      loanType: body.loanType,
      amount: body.amount,
      tenureMonths: body.tenureMonths,
      purpose: body.purpose,
    });
    res.status(201).json({
      success: true,
      message: "Request created successfully",
      data: request,
    });
  } catch (error) {
    next(error);
  }
};

const myRequests = async (req, res, next) => {
  try {
    const requests = await getRequestsForUser(req.user._id);
    res.status(200).json({
      success: true,
      message: "Requests fetched successfully",
      count: requests.length,
      data: requests,
    });
  } catch (error) {
    next(error);
  }
};

const allRequests = async (req, res, next) => {
  try {
    const requests = await getAllRequests();
    res.status(200).json({
      success: true,
      message: "Requests fetched successfully",
      count: requests.length,
      data: requests,
    });
  } catch (error) {
    next(error);
  }
};

const getOne = async (req, res, next) => {
  try {
    validateRequestId(req.params.id);
    const request = await getRequestById(req.params.id);
    if (!request) {
      throw httpError(404, "Request not found");
    }
    if (req.user.role !== "ADMIN") {
      requireOwnerForRead(request, req.user._id);
    }
    await request.populate([
      { path: "user", select: "name email role" },
      { path: "reviewedBy", select: "name email" },
    ]);
    res.status(200).json({
      success: true,
      message: "Request fetched successfully",
      data: request,
    });
  } catch (error) {
    next(error);
  }
};

const edit = async (req, res, next) => {
  try {
    validateRequestId(req.params.id);
    const request = await getRequestById(req.params.id);
    if (!request) {
      throw httpError(404, "Request not found");
    }
    requireOwnerForChange(request, req.user);
    requirePending(request);

    const body = req.body || {};
    const keys = Object.keys(body);
    if (keys.some((key) => !editableFields.has(key))) {
      throw httpError(400, editableFieldsMessage);
    }
    if (keys.length === 0) {
      throw httpError(400, "No fields provided to update");
    }

    const fields = Object.fromEntries(keys.map((key) => [key, body[key]]));
    const updated = await updateRequest(request, fields);
    res.status(200).json({
      success: true,
      message: "Request updated successfully",
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

const cancel = async (req, res, next) => {
  try {
    validateRequestId(req.params.id);
    const request = await getRequestById(req.params.id);
    if (!request) {
      throw httpError(404, "Request not found");
    }
    requireOwnerForChange(request, req.user);
    requirePending(request);

    const cancelled = await cancelRequest(request);
    res.status(200).json({
      success: true,
      message: "Request cancelled successfully",
      data: cancelled,
    });
  } catch (error) {
    next(error);
  }
};

const decide = async (req, res, next) => {
  try {
    validateRequestId(req.params.id);
    const request = await getRequestById(req.params.id);
    if (!request) {
      throw httpError(404, "Request not found");
    }
    requirePending(request);

    const { status, remarks } = req.body || {};
    if (status !== "APPROVED" && status !== "REJECTED") {
      throw httpError(400, "Status must be APPROVED or REJECTED");
    }
    if (
      status === "REJECTED" &&
      (typeof remarks !== "string" || !remarks.trim())
    ) {
      throw httpError(400, "Remarks are required when rejecting a request");
    }

    const decided = await decideRequest(request, {
      status,
      remarks,
      adminId: req.user._id,
    });
    res.status(200).json({
      success: true,
      message: `Request ${status === "APPROVED" ? "approved" : "rejected"} successfully`,
      data: decided,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { create, myRequests, allRequests, getOne, edit, cancel, decide };
