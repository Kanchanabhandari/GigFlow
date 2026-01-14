import express from "express";
import { placeBid, getBidsByJob, rejectBid, hireBid } from "../controllers/bidController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/submit", authMiddleware, placeBid);
router.get("/:gigId", authMiddleware, getBidsByJob);
router.put("/reject/:bidId", authMiddleware, rejectBid);  
router.patch("/hire/:bidId", authMiddleware, hireBid);

export default router;