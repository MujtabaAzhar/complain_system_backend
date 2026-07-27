const mongoose = require('mongoose');
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Mongo Connect ho gaya!');
    } catch (error){
        console.error('DB connection fail: ', error.message);
        process.exit(1);
    }
};

module.exports = connectDB;