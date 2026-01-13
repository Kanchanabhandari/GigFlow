import express from "express";
import { placeBid, getBidsByJob, hireBid} from "../controllers/bidController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/submit", authMiddleware, placeBid);
router.get("/:gigId", authMiddleware, getBidsByJob);

router.patch("/:bidId/hire", authMiddleware, hireBid);

export default router;
