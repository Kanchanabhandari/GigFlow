import express from "express";
import {
  createJob,
  getJobs,
  getJobById,
  updateJob,
  deleteJob
} from "../controllers/jobController.js";

import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// CREATE Job
router.post("/create", authMiddleware, createJob);

// GET all jobs
router.get("/", getJobs);

// UPDATE job
router.put("/:id", authMiddleware, updateJob);

// DELETE job
router.delete("/:id", authMiddleware, deleteJob);

// GET job by ID
router.get("/:id", getJobById);

export default router;
