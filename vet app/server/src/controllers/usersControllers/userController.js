const asyncHandler = require("express-async-handler");
const bcrypt = require("bcryptjs");
const User = require("../../models/userModel/user");
const Appointment = require("../../models/userModel/appointment");
const { generateToken } = require("../../config/generateToken");
const moment = require("moment");
const Doctor = require("../../models/userModel/doctor");

const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  let pic;
  if (req.file) {
    pic = req.file.path;
  } else {
    pic =
      "https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg";
  }
  let { role } = req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Please enter all fields");
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }

  // Hash password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    pic,
    role: role?.role || "user",
    isDoctor: false,
    notification: [],
    seennotification: []
  });

  if (user) {
    res.status(201).json({
      _id: user.id,
      name: user.name,
      email: user.email,
      pic: user.pic,
      role: user.role,
      isDoctor: user.isDoctor,
      notification: user.notification,
      seennotification: user.seennotification,
      token: generateToken(user._id),
    });
  } else {
    res.status(400);
    throw new Error("Failed to register user!");
  }
});

const authUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  
  if (!user) {
    res.status(401);
    throw new Error("User not found");
  }

  const isPasswordMatch = await bcrypt.compare(password, user.password);
  
  if (!isPasswordMatch) {
    res.status(401);
    throw new Error("Invalid password");
  }

  // Check if user is a doctor and get their status
  const doctor = await Doctor.findOne({ userId: user._id });
  if (doctor) {
    user.isDoctor = doctor.status === "approved";
  } else {
    user.isDoctor = false;
  }
  await user.save();

  res.json({
    _id: user.id,
    name: user.name,
    email: user.email,
    pic: user.pic,
    role: user.role,
    isDoctor: user.isDoctor,
    notification: user.notification,
    seennotification: user.seennotification,
    token: generateToken(user._id),
  });
});

const allUsers = asyncHandler(async (req, res) => {
  const keyword = req.query.search
    ? {
        $or: [
          { name: { $regex: req.query.search, $options: "i" } },
          { email: { $regex: req.query.search, $options: "i" } },
        ],
      }
    : {};
  const users = await User.find(keyword).find({ _id: { $ne: req.user._id } });
  res.send(users);
});

const getAllUsers = asyncHandler(async (req, res) => {
  const users = await User.find();
  if (users.length === 0) {
    res.status(404).json({ message: "No users found" });
    return;
  }
  return res.status(200).send(users);
});

const getAllNotificaton = asyncHandler(async (req, res) => {
  // Find the user by ID provided in the request body
  const user = await User.findOne({ _id: req.body.userId });
  // Append current unread notifications to seen notifications
  user.seennotification.push(...user.notification);
  user.notification = [];
  // Save the changes to the user document in the database
  const updatedUser = await user.save();
  // Send a success response
  res.status(200).send({
    success: true,
    message: "All notifications marked as read",
    data: updatedUser,
  });
});

const deleteNotification = asyncHandler(async (req, res) => {
  const user = await User.findOne({ _id: req.body.userId });
  user.notification = [];
  user.seennotification = [];
  const updatedUser = await user.save();
  updatedUser.password = undefined;
  res.status(200).send({
    success: true,
    message: "all notification deleted",
    data: updatedUser,
  });
});

const bookAppointment = asyncHandler(async (req, res) => {
  req.body.date = moment(req.body.date, "DD-MM-YYYY").toISOString();
  req.body.time = moment(req.body.time, "HH:mm").toISOString();
  req.body.status = "pending";

  const appointment = await Appointment.create(req.body);

  const user = await User.findOne({ _id: req.body.doctorInfo.userId });
  const notification = user.notification;
  notification.push({
    type: "new-appointment-request",
    message: `New Appointment Request From ${req.body.userInfo.name}`,
    onClickPath: "/user/appointments",
  });
  await user.save();

  res.status(201).send({
    success: true,
    message: "Appointment booked successfully",
    data: appointment,
  });
});

const checkAvailability = asyncHandler(async (req, res) => {
  const date = moment(req.body.date, "DD-MM-YY").toISOString();
  const fromTime = moment(req.body.time, "HH:mm")
    .subtract(1, "hours")
    .toISOString();
  const toTime = moment(req.body.time, "HH:mm").add(1, "hours").toISOString();
  const doctorId = req.body.doctorId;
  const appointments = await Appointment.find({
    doctorId,
    date,
    time: {
      $gte: fromTime,
      $lte: toTime,
    },
  });

  if (appointments.length > 0) {
    res.status(400).send({
      success: true,
      message: "Appointments not available",
    });
  } else {
    res.status(200).send({
      success: true,
      message: "Appointments available",
    });
  }
});

const getAppointments = asyncHandler(async (req, res) => {
  const appointments = await Appointment.find({ userId: req.user.id })
    .populate("doctorInfo", "firstName lastName phone email")
    .populate("userInfo", "name email");
  res.status(200).send({
    success: true,
    data: appointments,
  });
});

const deleteAppointment = asyncHandler(async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);
  
  if (!appointment) {
    res.status(404);
    throw new Error("Appointment not found");
  }

  // Check if the appointment belongs to the user
  if (appointment.userId !== req.user.id) {
    res.status(403);
    throw new Error("Not authorized to delete this appointment");
  }

  await appointment.deleteOne();
  
  res.status(200).json({
    success: true,
    message: "Appointment deleted successfully"
  });
});

module.exports = {
  registerUser,
  authUser,
  allUsers,
  getAllNotificaton,
  deleteNotification,
  bookAppointment,
  checkAvailability,
  getAppointments,
  getAllUsers,
  deleteAppointment,
};
