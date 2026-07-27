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

//Middleware
app.use(cors());              //React ko allow kerta hy
app.use(express.json());    //Json Body parse karo

// Uploaded files ko publicly serve karo: http://localhost:5000/uploads/<file>
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

//Test Route

app.get('/', (req, res) => {
    res.json({message: 'Complaint System API chal raha hai! 200ok'});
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


const PORT = process.env.PORT || 5000;

// ... express wagera ke baad, app.listen se pehle:
connectDB();

app.listen(PORT, () => {
    console.log(`Server chal raha hai port ${PORT} pe`);
});
