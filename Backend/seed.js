require("dotenv").config();
const mongoose = require("mongoose");

// Import models
const { DoctorModel } = require("./models/Doctor.model");
const { NurseModel } = require("./models/Nurse.model");
const { AdminModel } = require("./models/Admin.model");

// MongoDB Connection
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => {
    console.log("DB Connected");
    return seedData();
  })
  .catch((err) => console.log(err));

async function seedData() {
  try {
    // Delete old records (optional, but helps clean DB)
    await DoctorModel.deleteMany({});
    await NurseModel.deleteMany({});
    await AdminModel.deleteMany({});

    // Insert fresh default accounts
    const doctors = await DoctorModel.create({
      docID: 100,
      docName: "Dr Aman Kumar",
      email: "doctor@gmail.com",
      mobile: 9999999999,
      password: "masai", // plain-text because your login uses plain-text
    });

    const nurses = await NurseModel.create({
      nurseID: 200,
      name: "Nurse Priya",
      email: "nurse@gmail.com",
      mobile: 8888888888,
      password: "masai",
    });

    const admins = await AdminModel.create({
      adminID: 300,
      name: "Admin User",
      email: "admin@gmail.com",
      mobile: 7777777777,
      password: "masai",
    });

    console.log("Seed inserted successfully");
    console.log("Admin → ID: 300 | Password: masai");
    console.log("Doctor → ID: 100 | Password: masai");
    console.log("Nurse → ID: 200 | Password: masai");

    process.exit(0);
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
}
