const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
require('dotenv').config();

const authRoutes = require('./routes/auth.routes');
const storesRoutes = require('./routes/stores.routes');
const ratingsRoutes = require('./routes/ratings.routes');
const { errorHandler } = require('./middleware/error');

const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173' }));
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/stores', storesRoutes);
app.use('/api/v1/stores', ratingsRoutes); // nested ratings routes

app.get('/', (req, res) => res.send('Store Ratings API — running'));

app.get('/api/v1/health', (req, res) => res.json({ ok: true }));

app.use(errorHandler);

module.exports = app;
