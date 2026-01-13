import express from "express";
import { register, login, getUsers } from "../controllers/authController.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

router.get("/users", getUsers);   // 👈 YEH LINE ADD KARO
router.post("/logout", (req, res) => {
  res.clearCookie("token");
  return res.json({ message: "Logged out" });
});

export default router;
