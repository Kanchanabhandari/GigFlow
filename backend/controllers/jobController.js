import Job from "../models/Job.js";

// CREATE JOB
export const createJob = async (req, res) => {
  try {
    const { title, description, budget } = req.body;

    const job = await Job.create({
      title,
      description,
      budget,
      createdBy: req.userId
    });

    res.status(201).json({ message: "Job created", job });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET ALL JOBS
export const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find().populate("createdBy", "name email");
    res.status(200).json({ jobs });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET SINGLE JOB BY ID
export const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate("createdBy", "name email");
    if (!job) return res.status(404).json({ message: "Job not found" });
    res.json(job);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE JOB (Only job owner can update)
export const updateJob = async (req, res) => {
  try {
    const { title, description, budget } = req.body;

    const updatedJob = await Job.findByIdAndUpdate(
      req.params.id,
      { title, description, budget },
      { new: true }
    );

    res.json(updatedJob);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


// DELETE JOB (Only job owner)
export const deleteJob = async (req, res) => {
  try {

    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: "Job deleted successfully" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

