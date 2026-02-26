const router = require("express").Router();
const articleController = require("../controllers/articleController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, articleController.createArticle);

router.get("/search", articleController.searchArticles);

router.get(
    "/my",
    authMiddleware,
    articleController.getMyArticles
);

router.get("/", articleController.getAllArticles);

router.get("/:id", articleController.getArticleById);

router.put("/:id",
    authMiddleware,
    articleController.updateArticle
);

router.delete("/:id",
    authMiddleware,
    articleController.deleteArticle
);

module.exports = router;