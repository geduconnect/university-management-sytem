import express from "express";
import multer from "multer";
import XLSX from "xlsx";
import fs from "fs";
import path from "path";
import db from "../db.js";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// 🟢 GET all students
router.get("/", async (req, res) => {
  try {
    const [results] = await db.query("SELECT * FROM students ORDER BY id DESC");
    res.json({ success: true, data: results });
  } catch (err) {
    console.error("Error fetching students:", err);
    res.status(500).json({ success: false, message: "Database error" });
  }
});

// 🟢 POST upload Excel
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const { university, session } = req.body;
    if (!university || !session)
      return res
        .status(400)
        .json({ message: "University and Session are required" });

    const filePath = path.resolve(req.file.path);
    const workbook = XLSX.readFile(filePath);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet);

    if (!rows.length) {
      fs.unlinkSync(filePath);
      return res.status(400).json({ message: "Empty or invalid Excel file" });
    }

    const mappedData = rows.map((r) => ({
      session,
      university,
      center_code: r["CENTER CODE"] || "",
      sid: r["SID/ENROLL NUMBER"] || "",
      student_name: r["STUDENT NAME"] || "",
      course: r["COURSE"] || "",
      semester: r["SEMESTER"] || "",
      company_sharing: r["COMPANY SHARING"] || "",
      university_sharing: r["UNIVERSITY SHARING"] || "",
    }));

    const insertSQL = `
      INSERT INTO students (
        session, university, center_code, sid, student_name,
        course, semester, company_sharing, university_sharing
      ) VALUES ?
    `;

    const values = mappedData.map((r) => [
      r.session,
      r.university,
      r.center_code,
      r.sid,
      r.student_name,
      r.course,
      r.semester,
      r.company_sharing,
      r.university_sharing,
    ]);

    await db.query(insertSQL, [values]);
    fs.unlinkSync(filePath);

    res.json({
      success: true,
      message: "File uploaded & data imported successfully",
    });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ message: "Upload failed", error: err.message });
  }
});

// 🟢 DELETE reset students
router.delete("/reset", async (req, res) => {
  try {
    await db.query("TRUNCATE TABLE students");
    res.json({ success: true, message: "All student records deleted" });
  } catch (err) {
    console.error("Reset error:", err);
    res.status(500).json({ message: "Failed to reset students" });
  }
});

export default router;
