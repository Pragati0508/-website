// backend/server.js
require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const cookieParser = require('cookie-parser');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const cors = require('cors');


const app = express();
connectDB();


app.use(helmet());
app.use(express.json());
app.use(cookieParser());


const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use(limiter);


// CORS - allow the frontend origin and credentials
app.use(
cors({
origin: 'http://localhost:3000',
credentials: true
})
);


app.use('/api/auth', require('./routes/auth'));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));