import db from "../db.js";
import XLSX from "xlsx";
import path from "path";
import fs from "fs";

const COLUMN_MAP = {
  SNO: "sno",
  "STUDENT NAME": "student_name",
  UNIVERSITY: "university",
  "CENTER CODE": "center_code",
  COURSE: "course",
  "COMPANY SHARING": "company_sharing",
  "UNIVERSITY SHARING": "university_sharing",
  "SID/ENROLL NUMBER": "sid",
  SEMESTER: "semester",
  SESSION: "session",
};

// helper: normalize header names
const normalize = (s) => String(s || "").trim().toUpperCase();

export const uploadStudents = async (req, res) => {
  try {
    if (!req.file)
      return res.status(400).json({ success: false, message: "No file uploaded" });

    const formUniversity = req.body.university || null;
    const formSession = req.body.session || null;

    const filePath = req.file.path;
    const workbook = XLSX.readFile(filePath);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const rawData = XLSX.utils.sheet_to_json(sheet, { defval: null });

    const rows = rawData.map((row) => {
      const normalizedRow = {};
      Object.keys(row).forEach((k) => (normalizedRow[normalize(k)] = row[k]));

      const mapped = {};
      for (const [excelHeader, dbCol] of Object.entries(COLUMN_MAP)) {
        const value = normalizedRow[normalize(excelHeader)];
        mapped[dbCol] = value !== undefined ? value : null;
      }

      if ((!mapped.university || mapped.university === "") && formUniversity) {
        mapped.university = formUniversity;
      }
      if ((!mapped.session || mapped.session === "") && formSession) {
        mapped.session = formSession;
      }

      return [
        mapped.sno,
        mapped.student_name,
        mapped.university,
        mapped.center_code,
        mapped.course,
        mapped.company_sharing,
        mapped.university_sharing,
        mapped.sid,
        mapped.semester,
        mapped.session,
      ];
    });

    if (rows.length === 0) {
      fs.unlink(filePath, () => {});
      return res.status(400).json({ success: false, message: "No rows found in file" });
    }

    const sql = `
      INSERT IGNORE INTO students
      (sno, student_name, university, center_code, course, company_sharing, university_sharing, sid, semester, session)
      VALUES ?
    `;

    const [result] = await db.query(sql, [rows]);

    fs.unlink(filePath, () => {});

    const [students] = await db.query(`
      SELECT sno, student_name, university, center_code, course,
             company_sharing, university_sharing, sid, semester, session
      FROM students
      ORDER BY sno ASC
    `);

    res.json({
      success: true,
      message: `Upload completed. ${result.affectedRows} new rows added.`,
      inserted: result.affectedRows,
      data: students,
    });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};

export const getStudents = async (req, res) => {
  try {
    const { university, center_code, course, search, sid, student_name, session, semester } = req.query;

    let sql = `
      SELECT sno, student_name, university, center_code, course,
             company_sharing, university_sharing, sid, semester, session
      FROM students
      WHERE 1=1
    `;
    const params = [];

    const filters = { university, center_code, course, sid, student_name, session, semester };
    for (const [key, value] of Object.entries(filters)) {
      if (value) {
        sql += ` AND ${key} = ?`;
        params.push(value);
      }
    }

    if (search) {
      const like = `%${search}%`;
      sql += `
        AND (
          student_name LIKE ? OR university LIKE ? OR center_code LIKE ? OR
          course LIKE ? OR sid LIKE ?
        )
      `;
      params.push(like, like, like, like, like);
    }

    const [results] = await db.query(sql, params);
    res.json({ success: true, data: results });
  } catch (err) {
    console.error("Get students error:", err);
    res.status(500).json({ success: false, error: err.message, data: [] });
  }
};

export const resetStudents = async (req, res) => {
  try {
    const [result] = await db.query("DELETE FROM students");
    res.json({ success: true, message: `${result.affectedRows} students deleted` });
  } catch (err) {
    console.error("Reset students error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};
