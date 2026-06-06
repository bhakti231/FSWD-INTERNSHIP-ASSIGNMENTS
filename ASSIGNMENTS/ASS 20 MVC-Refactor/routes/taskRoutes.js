const express = require("express");
const { body } = require("express-validator");
const taskController = require("../controllers/taskController");
const validateRequest = require("../middleware/validateRequest");

const router = express.Router();

router.get("/", taskController.getTasks);
router.get("/:id", taskController.getTask);
router.post(
  "/",
  body("title").notEmpty().withMessage("Title is required"),
  validateRequest,
  taskController.createTask
);
router.put("/:id", taskController.updateTask);
router.delete("/:id", taskController.deleteTask);

module.exports = router;
