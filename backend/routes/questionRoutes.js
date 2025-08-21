var express = require("express");
const {
  listQuestionSetController,
  getQuestionSetController,
  saveAttemptedQuestionController,
  getQuestionSetForAdminController, // Import new controller
} = require("../controller/questionController");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");
const { adminOnlyMiddleware } = require("../middleware/RoleMiddleware"); // Import admin middleware
var router = express.Router();

router.get("/set/list", validateTokenMiddleware, listQuestionSetController);
router.get("/set/:id", validateTokenMiddleware, getQuestionSetController);

// New route for admins
router.get(
  "/set/admin/:id",
  validateTokenMiddleware,
  adminOnlyMiddleware,
  getQuestionSetForAdminController
);

router.post(
  "/answer/attempt",
  validateTokenMiddleware,
  saveAttemptedQuestionController
);

module.exports = router;
