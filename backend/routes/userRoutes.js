var express = require("express");

const {
  createUserController,
  loginHandleController,
  getUserListController,
  viewMyProfileController,
  updateProfileMeController,
  getUserQuizHistoryController, // Import new controller
} = require("../controller/userController");
const { validateTokenMiddleware } = require("../middleware/AuthMiddleware");
const { uploadMiddleware } = require("../middleware/FileHandleMiddleware");
var router = express.Router();

router.post("/create", createUserController);
router.post("/login", loginHandleController);
router.get("/list", validateTokenMiddleware, getUserListController);

router.put(
  "/profile",
  validateTokenMiddleware,
  uploadMiddleware.single("profileImg"),
  updateProfileMeController
);

router.get("/profile/me", validateTokenMiddleware, viewMyProfileController);
router.get(
  "/history/:userId",
  validateTokenMiddleware,
  getUserQuizHistoryController
);

module.exports = router;
