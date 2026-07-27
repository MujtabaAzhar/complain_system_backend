const path = require('path');
const { put } = require('@vercel/blob');

// Multer ki in-memory files ko Vercel Blob par upload karta hai aur
// wahi shape wapas karta hai jo Complaint model ke attachments me save hoti hai.
// BLOB_READ_WRITE_TOKEN Vercel khud inject karta hai jab Blob store connect ho.
async function uploadAttachments(files = []) {
    if (!files.length) return [];

    if (!process.env.BLOB_READ_WRITE_TOKEN) {
        throw new Error('BLOB_READ_WRITE_TOKEN set nahi hai — Vercel Blob store connect karo.');
    }

    return Promise.all(
        files.map(async (file) => {
            const ext = path.extname(file.originalname);
            // Unique key taake do files kabhi clash na karen
            const key = `complaints/${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;

            const blob = await put(key, file.buffer, {
                access: 'public',
                contentType: file.mimetype,
            });

            return {
                url: blob.url,
                fileName: key,
                originalName: file.originalname,
                mimeType: file.mimetype,
                size: file.size,
            };
        })
    );
}

module.exports = { uploadAttachments };
