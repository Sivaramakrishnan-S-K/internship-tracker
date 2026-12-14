const express = require("express");
const Application = require("../models/Application");

const router = express.Router();

router.get("/", async (req, res) => {
  const applications = await Application.find().sort({ createdAt: -1 });
  res.json(applications);
});

router.post("/", async (req, res) => {
  const application = await Application.create(req.body);
  res.status(201).json(application);
});

router.put("/:id", async (req, res) => {
  const application = await Application.findByIdAndUpdate(req.params.id, req.body, {
    returnDocument: "after",
    runValidators: true,
  });
  if (!application) return res.status(404).json({ message: "Not found" });
  res.json(application);
});

router.delete("/:id", async (req, res) => {
  const application = await Application.findByIdAndDelete(req.params.id);
  if (!application) return res.status(404).json({ message: "Not found" });
  res.json({ message: "Deleted" });
});

module.exports = router;