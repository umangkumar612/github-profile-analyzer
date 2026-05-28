const express = require('express');
const router = express.Router();

const {
  analyzeProfile,
  getAllProfiles,
  getSingleProfile,
} = require('../controllers/githubController');

const validateUsername = require('../middleware/validateUsername');
const pagination = require('../middleware/pagination');
const applyRateLimit = require('../middleware/rateLimit');

// swagger tags are pulled from JSDoc in controllers/routes

router.get('/analyze/:username', validateUsername, applyRateLimit(), analyzeProfile);
router.get('/profiles', pagination, getAllProfiles);
router.get('/profiles/:username', validateUsername, getSingleProfile);

module.exports = router;

