const express = require("express");
const {
  create,
  myRequests,
  allRequests,
  getOne,
  edit,
  cancel,
  decide,
} = require("../controller/requestController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, authorizeRoles("USER"), create);
router.get("/my", protect, authorizeRoles("USER"), myRequests);
router.get("/", protect, authorizeRoles("ADMIN"), allRequests);
router.get("/:id", protect, getOne);
router.patch("/:id/cancel", protect, cancel);
router.patch("/:id/status", protect, authorizeRoles("ADMIN"), decide);
router.patch("/:id", protect, edit);

module.exports = router;
