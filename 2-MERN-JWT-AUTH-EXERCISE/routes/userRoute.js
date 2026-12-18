const express = require("express");
const {
  getUsers,
  getUser,
  patchUser,
  removeUser,
} = require("../controller/userController");
const {
  protect,
  authorizeRoles,
  ownProfileOrAdmin,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, authorizeRoles("ADMIN"), getUsers);
router.get("/:id", protect, ownProfileOrAdmin, getUser);
router.patch("/:id", protect, ownProfileOrAdmin, patchUser);
router.delete("/:id", protect, authorizeRoles("ADMIN"), removeUser);

module.exports = router;
