const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const departmentRoutes = require('./routes/departmentRoutes');
const complaintRoutes = require('./routes/complaintRoutes');
const responseRoutes = require('./routes/responseRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();

// CORS — production me sirf apne frontend ko allow karo.
// CORS_ORIGIN me comma se alag kar ke ek se zyada origin de sakte ho.
const allowedOrigins = (process.env.CORS_ORIGIN || '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

app.use(
    cors({
        // Koi origin set nahi hai (local dev) to sab allow — warna sirf listed
        origin: allowedOrigins.length ? allowedOrigins : true,
    })
);

app.use(express.json());

// Serverless cold start: routes chalne se pehle DB connection ready hona chahiye.
// connectDB cached hai, is liye pehli request ke baad ye bilkul free hai.
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error('DB connection fail:', error.message);
        res.status(503).json({ message: 'Database available nahi hai, thori der baad try karo.' });
    }
});

// Purane (local disk wale) attachments ke liye — naye files Vercel Blob par
// jate hain. Serverless par ye sirf read-only bundled files serve kar sakta hai.
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Health check / test route
app.get('/', (req, res) => {
    res.json({ message: 'Complaint System API chal raha hai! 200ok' });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/complaints', responseRoutes);

// Error handler — multer errors (file too big / wrong type) ko JSON me bhejo
app.use((err, req, res, next) => {
    res.status(400).json({ message: err.message || 'Something went wrong' });
});

module.exports = app;
