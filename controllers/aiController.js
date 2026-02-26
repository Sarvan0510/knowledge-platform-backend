const aiService = require("../services/aiServices");
const asyncHandler = require("../utils/asyncHandler");

exports.generateSummary = asyncHandler(async (req, res) => {
    const { content } = req.body;
    if (!content) throw { status: 400, message: "Content required" };

    const summary = await aiService.generateSummary(content);
    res.json({ summary });
});

exports.improveWithAI = asyncHandler(async (req, res) => {
    const { title, content } = req.body;
    if (!content) throw { status: 400, message: "Content required" };

    const result = await aiService.improveArticle(title, content);
    res.json(result);
});

exports.chatWithAI = asyncHandler(async (req, res) => {
    const { prompt } = req.body;
    if (!prompt) throw { status: 400, message: "Prompt required" };

    const result = await aiService.chatWithAI(prompt);
    res.json({ response: result });
});
