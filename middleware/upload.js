const multer = require('multer');
const path = require('path');

// Serverless par likhne layak disk nahi hoti, is liye file ko memory me lo.
// Wahan se controller ise Vercel Blob par upload karta hai (config/blob.js).
const storage = multer.memoryStorage();

// Only allow images and common document types
const allowed = /jpeg|jpg|png|gif|webp|pdf|doc|docx|txt|xls|xlsx|csv/;
const fileFilter = (req, file, cb) => {
    const extOk = allowed.test(path.extname(file.originalname).toLowerCase());
    const mimeOk = allowed.test(file.mimetype);
    if (extOk || mimeOk) return cb(null, true);
    cb(new Error('Only images and documents (pdf, doc, xls, txt) are allowed.'));
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB per file
});

module.exports = upload;
