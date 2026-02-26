const router = require("express").Router();
const aiController = require("../controllers/aiController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/summary", authMiddleware, aiController.generateSummary);
router.post("/improve", authMiddleware, aiController.improveWithAI);
router.post("/chat", authMiddleware, aiController.chatWithAI);

module.exports = router;
