const mongoose = require('mongoose');

// Vercel par har request ek naye serverless container me chal sakti hai.
// Agar har baar naya connection banayen to sirf handshake ~2s le leta hai,
// isliye connection ko global par cache karte hain aur reuse karte hain.
let cached = global.__mongooseConn;
if (!cached) {
    cached = global.__mongooseConn = { conn: null, promise: null };
}

const connectDB = async () => {
    if (cached.conn) return cached.conn;

    if (!process.env.MONGODB_URI) {
        throw new Error('MONGODB_URI env var set nahi hai.');
    }

    if (!cached.promise) {
        cached.promise = mongoose.connect(process.env.MONGODB_URI, {
            // Atlas reachable na ho to 30s (default) hang na ho — jaldi fail karo
            serverSelectionTimeoutMS: 8000,
            // Serverless container ko bara pool nahi chahiye
            maxPoolSize: 10,
        });
    }

    try {
        cached.conn = await cached.promise;
    } catch (error) {
        // Fail hua to promise clear karo warna agli request bhi wahi error dekhegi
        cached.promise = null;
        throw error;
    }

    return cached.conn;
};

module.exports = connectDB;
