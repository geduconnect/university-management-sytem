import db from "../db.js";
import XLSX from "xlsx";
import fs from "fs";

const COLUMN_MAP = {
  "CENTER CODE": "center_code",
  "AMOUNT": "amount",
  "PAYMENT MODE": "payment_mode",
  "REF ID/TRANSACTION ID": "ref_id",
  "TRANSACTION DATE": "transaction_date"
};

export const uploadPayments = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });
    if (!req.body.university || !req.body.session)
      return res.status(400).json({ message: "University and Session required" });

    const filePath = req.file.path;
    const workbook = XLSX.readFile(filePath);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = XLSX.utils.sheet_to_json(sheet);

    const rows = [];

    for (const row of data) {
      const rowData = {};
      for (const [excelHeader, dbColumn] of Object.entries(COLUMN_MAP)) {
        rowData[dbColumn] = row[excelHeader] ?? null;
      }

      if (!rowData.ref_id) continue;

      // Convert Excel serial date to MySQL date
      if (rowData.transaction_date && typeof rowData.transaction_date === "number") {
        rowData.transaction_date = new Date((rowData.transaction_date - 25569) * 86400 * 1000)
          .toISOString().split("T")[0];
      }

      rows.push([
        req.body.university,    // take university from form
        req.body.session,       // take session from form
        rowData.center_code,
        rowData.amount,
        rowData.payment_mode,
        rowData.ref_id,
        rowData.transaction_date
      ]);
    }

    let inserted = 0;
    if (rows.length) {
      const sql = `
        INSERT IGNORE INTO payments
        (university, session, center_code, amount, payment_mode, ref_id, transaction_date)
        VALUES ?
      `;
      const [result] = await db.query(sql, [rows]);
      inserted = result.affectedRows;
    }

    // Delete uploaded file
    fs.unlink(filePath, (err) => {
      if (err) console.error("File delete error:", err);
    });

    res.json({ message: "Upload completed", inserted });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ error: err.message });
  }
};

export const getPayments = async (req, res) => {
  try {
    const { university, session, center_code, payment_mode, search } = req.query;

    let sql = `SELECT university, session, center_code, amount, payment_mode, ref_id, transaction_date FROM payments WHERE 1=1`;
    const params = [];

    if (university) { sql += " AND university=?"; params.push(university); }
    if (session) { sql += " AND session=?"; params.push(session); }
    if (center_code) { sql += " AND center_code=?"; params.push(center_code); }
    if (payment_mode) { sql += " AND payment_mode=?"; params.push(payment_mode); }
    if (search) {
      sql += ` AND (
        university LIKE ? OR
        session LIKE ? OR
        center_code LIKE ? OR
        payment_mode LIKE ? OR
        ref_id LIKE ?
      )`;
      const like = `%${search}%`;
      params.push(like, like, like, like, like);
    }

    const [results] = await db.query(sql, params);
    res.json(Array.isArray(results) ? results : []);
  } catch (err) {
    console.error("Get payments error:", err);
    res.status(500).json({ error: err.message, data: [] });
  }
};
