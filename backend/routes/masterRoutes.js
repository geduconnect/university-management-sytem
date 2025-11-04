import express from "express";
import db from "../db.js";

const router = express.Router();

function deriveSessionFromDateColExpr(colName) {
  // Maps date -> JULY or JAN session automatically
  return `(CASE 
            WHEN MONTH(${colName}) BETWEEN 1 AND 6 THEN CONCAT('JAN ', YEAR(${colName})) 
            ELSE CONCAT('JULY ', YEAR(${colName})) 
          END)`;
}

router.get("/summary", async (req, res) => {
  try {
    // University-wise Summary
    const [universitySummary] = await db.query(`
      SELECT 
        s.university,
        COUNT(DISTINCT s.id) AS total_students,
        COUNT(DISTINCT p.id) AS total_payments,
        IFNULL(SUM(p.amount), 0) AS total_amount,
        IFNULL(SUM(s.company_sharing), 0) AS company_sharing,
        IFNULL(SUM(s.university_sharing), 0) AS university_sharing
      FROM students s
      LEFT JOIN payments p
        ON s.center_code = p.center_code
        AND s.university = p.university
        AND (s.session = p.session OR p.session IS NULL)
      GROUP BY s.university
      ORDER BY s.university;
    `);

    // Center (IGC)-wise Summary - ensure session is visible
    const [centerSummary] = await db.query(`
      SELECT
        s.university,
        s.center_code,
        COALESCE(NULLIF(TRIM(s.session), ''), ${deriveSessionFromDateColExpr("p.transaction_date")}, 'UNKNOWN') AS session,
        COUNT(DISTINCT s.id) AS total_students,
        COUNT(DISTINCT p.id) AS total_payments,
        IFNULL(SUM(p.amount), 0) AS total_amount,
        IFNULL(SUM(s.company_sharing), 0) AS company_sharing,
        IFNULL(SUM(s.university_sharing), 0) AS university_sharing
      FROM students s
      LEFT JOIN payments p
        ON s.center_code = p.center_code
        AND s.university = p.university
        AND (s.session = p.session OR p.session IS NULL)
      GROUP BY s.university, s.center_code, session
      ORDER BY s.university, s.center_code, session;
    `);

    // Session-wise Summary
    const [sessionSummary] = await db.query(`
      SELECT
        COALESCE(NULLIF(TRIM(s.session), ''), ${deriveSessionFromDateColExpr("p.transaction_date")}, 'UNKNOWN') AS session,
        COUNT(DISTINCT s.id) AS total_students,
        COUNT(DISTINCT p.id) AS total_payments,
        IFNULL(SUM(p.amount), 0) AS total_amount,
        IFNULL(SUM(s.company_sharing), 0) AS company_sharing,
        IFNULL(SUM(s.university_sharing), 0) AS university_sharing
      FROM students s
      LEFT JOIN payments p
        ON s.center_code = p.center_code
        AND s.university = p.university
        AND (s.session = p.session OR p.session IS NULL)
      GROUP BY session
      ORDER BY session;
    `);

    res.json({
      success: true,
      summary: {
        universityWise: universitySummary,
        centerWise: centerSummary,
        sessionWise: sessionSummary,
      },
    });
  } catch (err) {
    console.error("Summary API Error:", err);
    res.status(500).json({ success: false, message: "Error fetching summary", error: err.message });
  }
});

export default router;
