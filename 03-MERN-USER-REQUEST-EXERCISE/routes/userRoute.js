const express = require("express");
const {
  getUsers,
  getUser,
  removeUser,
  getUserRequests,
} = require("../controller/userController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect, authorizeRoles("ADMIN"));

router.get("/", getUsers);
router.get("/:id/requests", getUserRequests);
router.get("/:id", getUser);
router.delete("/:id", removeUser);

module.exports = router;
