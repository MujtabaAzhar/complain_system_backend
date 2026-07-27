const jwt = require('jsonwebtoken');
const User = require('../models/User');

//Login is Important
const protect = async (req,res, next) =>  {
    let token;
    if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try{
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select('-password');
            next();
        }  catch (error) {
            res.status(401).json({message: 'Invalid Token'});
        }
    }
    else {
            res.status(401).json({message: 'Token not Found please login.'});
    }
};

//Role Check
const authorize = (...roles) => {
    return (req,res,next) => {
        if(!roles.includes(req.user.role)){
            return res.status(403).json({message: 'Permission Not Allowed.'});
        }
        next();
    };
};

module.exports = {protect, authorize};