const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

const router = express.Router();

router.get("/profile", authMiddleware, (req, res) => {
  res.json({ message: "Any logged-in user can see this profile.", user: req.user });
});

router.get("/admin-dashboard", authMiddleware, roleMiddleware(["admin"]), (req, res) => {
  res.json({ message: "Only admin users can access this dashboard." });
});

router.get("/user-dashboard", authMiddleware, roleMiddleware(["admin", "user"]), (req, res) => {
  res.json({ message: "Admin and user roles can access this dashboard." });
});

module.exports = router;
