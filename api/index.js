// Vercel serverless entry point.
// vercel.json har request ko yahan rewrite karta hai, aur Express
// original URL (/api/auth/login wagera) khud handle kar leta hai.
module.exports = require('../app');
