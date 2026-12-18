const express = require("express");
const router = express.Router();

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

const {
  createLoanRequest,
  getMyLoanRequests,
  getAllLoanRequests,
  getLoanRequestById,
  editLoanRequest,
  cancelLoanRequest,
  updateLoanRequestStatus
} = require("../controller/requestController");

router.post(
  "/",
  protect,
  authorizeRoles("USER"),
  createLoanRequest
);

router.get(
  "/my",
  protect,
  authorizeRoles("USER"),
  getMyLoanRequests
);

router.get(
  "/",
  protect,
  authorizeRoles("ADMIN"),
  getAllLoanRequests
);


router.get(
  "/:id",
  protect,
  getLoanRequestById
);


router.patch(
  "/:id",
  protect,
  editLoanRequest
);


router.patch(
  "/:id/cancel",
  protect,
  cancelLoanRequest
);


router.patch(
  "/:id/status",
  protect,
  authorizeRoles("ADMIN"),
  updateLoanRequestStatus
);

module.exports = router;