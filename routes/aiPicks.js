const express = require('express');
const router = express.Router();
const { getAIPicks } = require('../controllers/aiController');

router.get('/', getAIPicks);

module.exports = router;
