const express = require("express");
const router = express.Router();
const { isAuthenticated, restrictTo } = require("../middlewares/auth");
const studentController = require("../controllers/student");

// Student dashboard
router.get("/dashboard", isAuthenticated, restrictTo("student", "admin"), studentController.getDashboard);

// Student registered events
router.get("/my-events", isAuthenticated, restrictTo("student", "admin"), studentController.getMyEvents);

// Student clubs
router.get("/my-clubs", isAuthenticated, restrictTo("student", "admin"), studentController.getMyClubs);

// Student event registration
router.post("/register/:eventId", isAuthenticated, restrictTo("student", "admin"), studentController.registerForEvent);

module.exports = router;
