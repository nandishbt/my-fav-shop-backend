import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { randomUUID } from "node:crypto";
import { users } from "../data/store.js";
import auth from "../middleware/auth.js";

const router = Router();

function createToken(userId) {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
}
function publicUser(user) {
  return { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt };
}

router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ message: "Name, email and password are required" });
    }
    if (password.length < 6) return res.status(400).json({ message: "Password must be at least 6 characters" });
    const normalizedEmail = email.toLowerCase().trim();
    if (users.some(user => user.email === normalizedEmail)) {
      return res.status(409).json({ message: "Email is already registered" });
    }
    const user = {
      id: randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      password: await bcrypt.hash(password, 10),
      createdAt: new Date().toISOString()
    };
    users.push(user);
    res.status(201).json({ token: createToken(user.id), user: publicUser(user) });
  } catch (error) { next(error); }
});

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email and password are required" });
    const user = users.find(item => item.email === email.toLowerCase().trim());
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    res.json({ token: createToken(user.id), user: publicUser(user) });
  } catch (error) { next(error); }
});

router.get("/me", auth, (req, res) => res.json({ user: publicUser(req.user) }));

export default router;
