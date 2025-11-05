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

// 🟢 POST upload Excel (skips duplicates)
router.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file)
      return res.status(400).json({ message: "No file uploaded" });

    const { university, session } = req.body;
    if (!university || !session)
      return res
        .status(400)
        .json({ message: "University and Session are required" });

    const filePath = path.resolve(req.file.path);
    const workbook = XLSX.readFile(filePath);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rows = XLSX.utils.sheet_to_json(sheet, { defval: "" }); // ✅ Prevent undefined → null

    if (!rows.length) {
      fs.unlinkSync(filePath);
      return res.status(400).json({ message: "Empty or invalid Excel file" });
    }

    console.log("✅ First Row Sample:", rows[0]); // 👈 check exact header names in terminal

    // 🧠 FIX: handle all possible header cases (uppercase, lowercase, spaces)
    const mappedData = rows.map((r) => {
      const get = (key) =>
        r[key] ||
        r[key.toUpperCase()] ||
        r[key.toLowerCase()] ||
        r[key.trim()] ||
        "";

      return {
        session,
        university,
        center_code: get("CENTER CODE") || get("Center Code") || get("Center"),
        sid: get("SID/ENROLL NUMBER") || get("SID") || get("Enroll Number"),
        student_name: get("STUDENT NAME") || get("Student Name"),
        course: get("COURSE") || get("Program") || "",
        semester: get("SEMESTER") || get("Sem") || "",
        company_sharing: get("COMPANY SHARING") || 0,
        university_sharing: get("UNIVERSITY SHARING") || 0,
      };
    });

    // 🛑 Remove empty rows and duplicates
    const uniqueData = [];
    const seenSIDs = new Set();

    for (const student of mappedData) {
      if (!student.sid) continue; // skip if sid missing
      if (seenSIDs.has(student.sid)) continue;
      seenSIDs.add(student.sid);
      uniqueData.push(student);
    }

    if (!uniqueData.length) {
      fs.unlinkSync(filePath);
      return res
        .status(400)
        .json({ message: "No valid rows found. Check your Excel headers." });
    }

    // ✅ SQL Insert
    const insertSQL = `
      INSERT INTO students (
        session, university, center_code, sid, student_name,
        course, semester, company_sharing, university_sharing
      ) VALUES ?
      ON DUPLICATE KEY UPDATE
        student_name = VALUES(student_name),
        course = VALUES(course),
        semester = VALUES(semester),
        company_sharing = VALUES(company_sharing),
        university_sharing = VALUES(university_sharing)
    `;

    const values = uniqueData.map((r) => [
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
      message: `✅ Uploaded successfully (${uniqueData.length} students)`,
    });
  } catch (err) {
    console.error("❌ Upload error:", err);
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
