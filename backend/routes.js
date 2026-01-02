import express from "express";
import { projects, certifications } from "./data.js";

const router = express.Router();

router.get("/projects", (req, res) => {
  res.json(projects);
});

router.get("/certifications", (req, res) => {
  res.json(certifications);
});

export default router;
