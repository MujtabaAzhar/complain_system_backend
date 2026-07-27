// Sirf LOCAL development ke liye. Vercel par api/index.js entry point hai
// aur wahan app.listen ki zaroorat nahi hoti (serverless khud handle karta hai).
const app = require('./app');
const connectDB = require('./config/db');

const PORT = process.env.PORT || 5000;

connectDB()
    .then(() => {
        console.log('Mongo Connect ho gaya!');
        app.listen(PORT, () => {
            console.log(`Server chal raha hai port ${PORT} pe`);
        });
    })
    .catch((error) => {
        console.error('DB connection fail: ', error.message);
        process.exit(1);
    });
