const express = require('express');
const { addOrUpdateRating, listRatingsForStore } = require('../controllers/ratings.controller');
const { authMiddleware, requireRole } = require('../middleware/auth');

const router = express.Router({ mergeParams: true });

router.post('/:id/ratings', authMiddleware, requireRole('USER','STORE_OWNER','ADMIN'), addOrUpdateRating);
router.get('/:id/ratings', authMiddleware, listRatingsForStore);

module.exports = router;
