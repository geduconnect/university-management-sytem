import fs from "fs";
import xlsx from "xlsx";
import pool from "../db.js";

// ✅ Upload Payments
export const uploadPayments = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    const { university, session } = req.body;
    if (!university || !session) {
      return res.status(400).json({ success: false, message: "University and Session are required" });
    }

    const workbook = xlsx.readFile(req.file.path);
    const sheet = workbook.SheetNames[0];
    const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheet]);

    let insertedCount = 0;
    let skippedCount = 0;

    for (const row of data) {
      const center_code = row["CENTER CODE"];
      const payment_mode = row["PAYMENT MODE"];
      const transaction_date = row["TRANSACTION DATE"]
        ? new Date(row["TRANSACTION DATE"])
        : null;
      const ref_id = row["REF ID/TRANSACTION ID"];
      const amount = parseFloat(row["AMOUNT"]) || 0;

      if (!center_code || !amount || !ref_id) {
        skippedCount++;
        continue;
      }

      // 🔍 Check duplicate by ref_id
      const [existing] = await pool.query(
        `SELECT id FROM payments WHERE ref_id = ?`,
        [ref_id]
      );

      if (existing.length > 0) {
        skippedCount++;
        continue;
      }

      // ✅ Insert new payment
      await pool.query(
        `INSERT INTO payments 
         (university, center_code, amount, payment_mode, transaction_date, ref_id, session)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [university, center_code, amount, payment_mode, transaction_date, ref_id, session]
      );

      insertedCount++;
    }

    fs.unlinkSync(req.file.path); // cleanup

    res.json({
      success: true,
      message: `${insertedCount} payment records uploaded, ${skippedCount} duplicates skipped.`,
    });
  } catch (err) {
    console.error("❌ Upload Error:", err);
    res.status(500).json({ success: false, message: "Error uploading payments" });
  }
};

// ✅ Get all payments
export const getPayments = async (req, res) => {
  try {
    const [payments] = await pool.query("SELECT * FROM payments ORDER BY id DESC");
    res.json({ success: true, payments });
  } catch (err) {
    console.error("❌ Fetch Error:", err);
    res.status(500).json({ success: false, message: "Error fetching payments" });
  }
};
