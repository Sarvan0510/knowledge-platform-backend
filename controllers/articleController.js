const articleRepo = require("../repositories/articleRepository");
const asyncHandler = require("../utils/asyncHandler");
const aiService = require("../services/aiServices");

exports.createArticle = asyncHandler(
    async (req, res) => {

        const { title, content, category, tags } = req.body;

        if (!title || !content)
            throw {
                status: 400,
                message: "Title and content required"
            };

        let summary = "Summary unavailable.";
        try {
            summary = await aiService.generateSummary(content);
        } catch (err) {
            console.error("AI Summary generation failed:", err.message);
        }

        await articleRepo.createArticle(
            title,
            content,
            summary,
            category,
            tags,
            req.userId
        );

        res.status(201).json("Article Created");

    });


exports.getAllArticles = asyncHandler(
    async (req, res) => {

        const page = parseInt(req.query.page) || 1;
        const limit = 5;

        const offset = (page - 1) * limit;

        const articles =
            await articleRepo.getAllArticles(
                limit, offset
            );

        res.json({
            page,
            data: articles
        });

    });


exports.getArticleById = asyncHandler(async (req, res) => {

    const article =
        await articleRepo.getArticleById(req.params.id);

    if (!article)
        throw { status: 404, message: "Article not found" };

    res.json(article);
});


exports.updateArticle = asyncHandler(async (req, res) => {

    const { id } = req.params;
    const { title, content, category, tags } = req.body;

    const result =
        await articleRepo.updateArticle(
            id, title, content, category, tags, req.userId
        );

    if (result.affectedRows === 0)
        throw {
            status: 403,
            message: "Not allowed or not found"
        };

    res.json("Article Updated");
});

exports.deleteArticle = asyncHandler(async (req, res) => {

    const result =
        await articleRepo.deleteArticle(
            req.params.id,
            req.userId
        );

    if (result.affectedRows === 0)
        throw {
            status: 403,
            message: "Not allowed or not found"
        };

    res.json("Article Deleted");

});

exports.searchArticles = asyncHandler(async (req, res) => {

    const { q } = req.query;

    if (!q)
        throw { status: 400, message: "Search query required" };

    const articles =
        await articleRepo.searchArticles(q);

    res.json(articles);

});

exports.getMyArticles = asyncHandler(
    async (req, res) => {

        const articles =
            await articleRepo.getUserArticles(
                req.userId
            );

        res.json(articles);

    });