const express = require('express');

const router = express.Router();

router.get('/health', async (_req, res) => {
  res.status(200).json({
    status: 'ok',
    service: 'Smart City Complaint Management API'
  });
});

module.exports = router;
