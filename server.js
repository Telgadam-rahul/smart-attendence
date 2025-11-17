const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

// ----- DB Connection -----
mongoose.connect("mongodb://127.0.0.1:27017/attendance", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ----- Schemas -----
const StudentSchema = new mongoose.Schema({
  roll: String,
  name: String,
  class: String
});
const Student = mongoose.model("Student", StudentSchema);

const AttendanceSchema = new mongoose.Schema({
  roll: String,
  date: String,   // e.g., "2025-11-17"
  status: String  // "Present" or "Absent"
});
const Attendance = mongoose.model("Attendance", AttendanceSchema);

// ----- Routes -----

// Get all students
app.get("/students", async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (err) {
    res.status(500).json({ message: "Error fetching students" });
  }
});

// Get attendance by student roll
app.get("/attendance/:roll", async (req, res) => {
  const roll = req.params.roll;
  try {
    const records = await Attendance.find({ roll });
    res.json(records);
  } catch (err) {
    res.status(500).json({ message: "Error fetching attendance" });
  }
});

// ----- Server -----
app.listen(5000, () => console.log("Server running on port 5000"));
