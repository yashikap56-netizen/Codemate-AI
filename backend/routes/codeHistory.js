const express = require("express");
const router = express.Router();

const CodeHistory = require("../models/CodeHistory");
const verifyToken = require("../middleware/auth");

// 1. SAVE CODE
router.post("/save", verifyToken, async (req, res) => {
    try {
        const { question, code, language } = req.body;

        if (!question || !question.trim()) {
            return res.status(400).json({
                message: "Question is required"
            });
        }

        if (!code || !code.trim()) {
            return res.status(400).json({
                message: "Code is required"
            });
        }

        if (!language || !language.trim()) {
            return res.status(400).json({
                message: "Language is required"
            });
        }

        const savedCode = await CodeHistory.create({
            userId: req.userId,
            question,
            code,
            language
        });

        res.status(201).json({
            message: "Code saved successfully!",
            history: savedCode
        });

    } catch (error) {
        console.error("Save Code Error:", error.message);

        res.status(500).json({
            message: "Failed to save code"
        });
    }
});

// 2. GET USER'S CODE HISTORY
router.get("/", verifyToken, async (req, res) => {
    try {
        const history = await CodeHistory.find({
            userId: req.userId
        }).sort({ createdAt: -1 });

        res.json({ history });

    } catch (error) {
        console.error("Fetch History Error:", error.message);

        res.status(500).json({
            message: "Failed to fetch code history"
        });
    }
});

module.exports = router;