const express = require("express");
const router = express.Router();
const {
  registerUser,
  authUser,
  allUsers,
  getAllNotificaton,
  deleteNotification,
  checkAvailability,
  getAppointments,
  bookAppointment,
  getAllUsers,
  deleteAppointment,
} = require("../controllers/usersControllers/userController");
const { protect } = require("../middleware/authMiddleware");
const upload = require("../config/fileUpload");

router.post("/register", upload.single("pic"), registerUser);
router.post("/login", authUser);
router.get("/", protect, allUsers);
router.get("/all-users", protect, getAllUsers);
router.post("/get-notification", protect, getAllNotificaton);
router.post("/delete-notification", protect, deleteNotification);
router.post("/book-appointment", protect, bookAppointment);
router.post("/check-availability", protect, checkAvailability);
router.get("/get-appointments", protect, getAppointments);
router.delete("/delete-appointment/:id", protect, deleteAppointment);

module.exports = router;
