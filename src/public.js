const express = require('express');
const router = express.Router();

router.get('/public', (req, res) => {
  res.send('Welcome to public route');
});

module.exports = router;