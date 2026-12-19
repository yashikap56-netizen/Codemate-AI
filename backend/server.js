const express = require("express");
const cors = require("cors");
const axios = require("axios");
const mongoose = require("mongoose");
require("dotenv").config();
console.log(
    "JWT_SECRET loaded:",
    Boolean(process.env.JWT_SECRET)
);

const { GoogleGenAI } = require("@google/genai");

const app = express();

app.use(cors());
app.use(express.json());
const authRoutes = require("./routes/auth");

app.use("/api/auth", authRoutes);
const codeHistoryRoutes = require("./routes/codeHistory");

app.use("/api/code-history", codeHistoryRoutes);

// Gemini AI setup
const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const MODEL = "gemini-3.5-flash-lite";

// Home route
app.get("/", (req, res) => {
    res.send("CodeMate AI Backend is Running!");
});

// Common AI function
async function askAI(prompt) {
    const response = await ai.models.generateContent({
        model: MODEL,
        contents: prompt
    });

    return response.text;
}

// 1. AI CHAT
app.post("/api/chat", async (req, res) => {
    try {
        const { message } = req.body;

        if (!message || !message.trim()) {
            return res.status(400).json({
                error: "Message is required"
            });
        }

        const reply = await askAI(message);

        res.json({ reply });

    } catch (error) {
        console.error("Chat Error:", error.message);

        res.status(500).json({
            error: "AI chat failed"
        });
    }
});

// 2. CODE EXPLAINER
app.post("/api/explain", async (req, res) => {
    try {
        const { code } = req.body;

        if (!code || !code.trim()) {
            return res.status(400).json({
                error: "Code is required"
            });
        }

        const explanation = await askAI(
            `Explain this code line by line in simple language:\n${code}`
        );

        res.json({ explanation });

    } catch (error) {
        console.error("Explain Error:", error.message);

        res.status(500).json({
            error: "Code explanation failed"
        });
    }
});

// 3. BUG DETECTOR
app.post("/api/debug", async (req, res) => {
    try {
        const { code } = req.body;

        if (!code || !code.trim()) {
            return res.status(400).json({
                error: "Code is required"
            });
        }

        const bugs = await askAI(
            `Analyze this code for bugs and errors.
Identify the issue, explain why it occurs, and suggest corrections.
If no issue is found, say so clearly.

Code:
${code}`
        );

        res.json({ bugs });

    } catch (error) {
        console.error("Debug Error:", error.message);

        res.status(500).json({
            error: "Bug detection failed"
        });
    }
});

// 4. CODE FIXER
app.post("/api/fix", async (req, res) => {
    try {
        const { code } = req.body;

        if (!code || !code.trim()) {
            return res.status(400).json({
                error: "Code is required"
            });
        }

        const fixedCode = await askAI(
            `Fix the errors in this code.
Return corrected code first in a code block.
Then explain what you changed.

Code:
${code}`
        );

        res.json({ fixedCode });

    } catch (error) {
        console.error("Fix Error:", error.message);

        res.status(500).json({
            error: "Code fixing failed"
        });
    }
});

// 5. CODE OPTIMIZER
app.post("/api/optimize", async (req, res) => {
    try {
        const { code } = req.body;

        if (!code || !code.trim()) {
            return res.status(400).json({
                error: "Code is required"
            });
        }

        const optimizedCode = await askAI(
            `Optimize the following code.

1. Improve readability.
2. Improve efficiency where possible.
3. Suggest better logic.
4. Return optimized code in a code block.
5. Explain the improvements.

Code:
${code}`
        );

        res.json({ optimizedCode });

    } catch (error) {
        console.error("Optimize Error:", error.message);

        res.status(500).json({
            error: "Code optimization failed"
        });
    }
});
const languageIds = {
    cpp: 54,
    java: 62,
    javascript: 63,
    python: 71,
    typescript: 74
};

// 6. CODE EXECUTION
app.post("/api/run", async (req, res) => {
    try {
        const { code, language, input = "" } = req.body;

        if (!code || !code.trim()) {
            return res.status(400).json({
                error: "Code is required"
            });
        }

        const languageId = languageIds[
            String(language).toLowerCase()
        ];

        if (!languageId) {
            return res.status(400).json({
                error: "Unsupported programming language"
            });
        }

        const baseURL = "https://ce.judge0.com";

        // Submit code
        const submission = await axios.post(
            `${baseURL}/submissions?base64_encoded=false&wait=false`,
            {
                source_code: code,
                language_id: languageId,
                stdin: input,
                cpu_time_limit: 5,
                wall_time_limit: 10
            },
            {
                headers: {
                    "Content-Type": "application/json"
                },
                timeout: 15000
            }
        );

        const token = submission.data.token;

        if (!token) {
            throw new Error("Compiler submission failed");
        }

        // Check execution result
        let result;

        for (let attempt = 0; attempt < 20; attempt++) {
            await new Promise(resolve =>
                setTimeout(resolve, 1000)
            );

            const response = await axios.get(
                `${baseURL}/submissions/${token}?base64_encoded=false`,
                { timeout: 15000 }
            );

            result = response.data;

            if (
                result.status &&
                result.status.id > 2
            ) {
                break;
            }
        }

        if (!result || !result.status || result.status.id <= 2) {
            return res.json({
                output: "Execution is taking longer than expected. Please try again.",
                status: "Processing"
            });
        }

        res.json({
            output:
                result.stdout ||
                result.compile_output ||
                result.stderr ||
                result.message ||
                result.status.description,
            status: result.status.description
        });

    } catch (error) {
        console.error("Run Error:", error.message);

        res.status(500).json({
            error: "Code execution failed: " +
                (error.response?.data?.error || error.message)
        });
    }
});

// MongoDB Connection and Start Server
const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully! ❤️");

        app.listen(PORT, () => {
            console.log(
                `Codemate AI server running on http://localhost:${PORT}`
            );
        });
    })
    .catch((error) => {
        console.error("MongoDB Connection Failed:", error.message);
    });