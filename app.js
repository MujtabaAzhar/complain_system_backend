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
// Trailing slash hata dete hain kyunke browser ka Origin header kabhi
// slash ke saath nahi aata — "...app/" likhna sab se aam galti hai.
const stripSlash = (u) => u.trim().replace(/\/+$/, '');

const allowedOrigins = (process.env.CORS_ORIGIN || '')
    .split(',')
    .map(stripSlash)
    .filter(Boolean);

// Vercel har deployment ka naya preview URL banata hai
// (project-abc123-team.vercel.app). Un ko bhi allow karte hain warna
// har naye deploy par CORS toot jata hai. Band karne ke liye
// ALLOW_VERCEL_PREVIEWS=false set kar do.
const allowPreviews = process.env.ALLOW_VERCEL_PREVIEWS !== 'false';

const previewPrefixes = allowedOrigins
    .map((o) => (o.match(/^https:\/\/([a-z0-9-]+)\.vercel\.app$/i) || [])[1])
    .filter(Boolean);

function isOriginAllowed(origin) {
    // Origin header nahi hai (curl, server-to-server, same-origin) — allow
    if (!origin) return true;

    // Kuch configure hi nahi kiya (local dev) — sab allow
    if (!allowedOrigins.length) return true;

    const clean = stripSlash(origin);
    if (allowedOrigins.includes('*') || allowedOrigins.includes(clean)) return true;

    if (allowPreviews) {
        const host = (clean.match(/^https:\/\/([a-z0-9.-]+)\.vercel\.app$/i) || [])[1];
        if (host && previewPrefixes.some((p) => host === p || host.startsWith(p + '-'))) {
            return true;
        }
    }

    console.warn(`CORS reject: ${clean} (allowed: ${allowedOrigins.join(', ') || 'none'})`);
    return false;
}

app.use(
    cors({
        origin: (origin, cb) => cb(null, isOriginAllowed(origin)),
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
