const express = require("express");
const router = express.Router();

const {
  protect,
  authorizeRoles
} = require("../middleware/authMiddleware");

const {
  getUsers,
  getUser,
  getRequestsOfUser,
  removeUser
} = require("../controller/userController");


router.use(protect, authorizeRoles("ADMIN"));


router.get("/", getUsers);


router.get("/:id/requests", getRequestsOfUser);


router.get("/:id", getUser);


router.delete("/:id", removeUser);

module.exports = router;