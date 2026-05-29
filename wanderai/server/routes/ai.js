const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const authMiddleware = require('../middleware/authMiddleware');
const { aiRateLimiter } = require('../middleware/rateLimiter');

router.use(authMiddleware);
router.use(aiRateLimiter);

router.post('/generate', aiController.generateItinerary);
router.post('/chat', aiController.chatItinerary);

module.exports = router;
