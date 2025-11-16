const express = require('express');
const { listStores, createStore, getStore } = require('../controllers/stores.controller');
const { authMiddleware, requireRole } = require('../middleware/auth');
const router = express.Router();

router.get('/', listStores);
router.post('/', authMiddleware, requireRole('ADMIN'), createStore);
router.get('/:id', getStore);

module.exports = router;
