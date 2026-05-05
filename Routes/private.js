const express = require('express');
const router = express.Router();
const authMiddleware = require('./middleware');

router.get('/private', authMiddleware, (req, res) => {
  res.send('Welcome to private route');
});

module.exports = router;
