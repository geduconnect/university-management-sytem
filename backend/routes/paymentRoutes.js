import express from "express";
import { uploadPayments, getPayments } from "../controllers/paymentController.js";
import { upload } from "../middleware/upload.js"; // ✅ fixed import

const router = express.Router();

// Upload Excel/CSV
router.post("/upload", upload.single("file"), uploadPayments);

// Get all payments
router.get("/", getPayments);

export default router;
