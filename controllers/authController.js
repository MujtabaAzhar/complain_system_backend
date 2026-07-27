const User = require('../models/User');
const generateToken = require('../config/generateToken');

// @desc New User on Top
// @route POST /api/auth/register

const register = async (req, res) => {
    try{
        const {name, email, password} = req.body;
        const userExists = await User.findOne({email});
        if(userExists) {
            return res.status(400).json({message: 'Email Already Exists.'});
        }
        // Public signup always creates a customer. Admin/employee accounts
        // are created by an admin via POST /api/users.
        const user = await User.create({name, email, password, role: 'customer'});
        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            token: generateToken(user._id),
        });

    }   catch (error){
        res.status(500).json({message: error.message});
    }
};

// @desc User Login
// @route POST /api/auth/login
const login = async (req, res) => {
    try{
        const {email, password} = req.body;
        const user = await User.findOne({email});

        if(user && (await user.matchPassword(password))){
            res.json({
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                token: generateToken(user._id),
            });
        } else {
            res.status(401).json({message: 'Email or Password is incorrect.'});
        }
    } catch (error) {
        res.status(500).json({message: 'error.message'});
    }
};

module.exports = {register, login};
