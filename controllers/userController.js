const User = require('../models/User');

// GET /api/users            -> all users
// GET /api/users?role=employee  -> filter by role
const getUsers = async (req, res) => {
    try {
        const filter = {};
        if (req.query.role) filter.role = req.query.role;
        const users = await User.find(filter)
            .select('-password')
            .populate('department', 'name')
            .sort('name');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// POST /api/users  (admin) -> create admin / employee / customer
const createUser = async (req, res) => {
    try {
        const { name, email, password, role = 'customer', department } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ message: 'Name, email and password are required.' });
        }
        // Employees must belong to a department
        if (role === 'employee' && !department) {
            return res.status(400).json({ message: 'An employee must be linked to a department.' });
        }

        const exists = await User.findOne({ email });
        if (exists) {
            return res.status(400).json({ message: 'Email Already Exists.' });
        }

        const user = await User.create({
            name,
            email,
            password,
            role,
            department: role === 'employee' ? department : department || null,
        });
        await user.populate('department', 'name');

        const obj = user.toObject();
        delete obj.password;
        res.status(201).json(obj);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// PUT /api/users/:id  (admin) -> update role / department / details
const updateUser = async (req, res) => {
    try {
        const { name, email, password, role, department } = req.body;
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found.' });

        if (name !== undefined) user.name = name;
        if (email !== undefined) user.email = email;
        if (role !== undefined) user.role = role;
        if (department !== undefined) user.department = department || null;
        if (password) user.password = password; // re-hashed by pre-save hook

        // Employees must belong to a department
        if (user.role === 'employee' && !user.department) {
            return res.status(400).json({ message: 'An employee must be linked to a department.' });
        }
        // Non-employees don't carry a department
        if (user.role !== 'employee') user.department = null;

        await user.save();
        await user.populate('department', 'name');

        const obj = user.toObject();
        delete obj.password;
        res.json(obj);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// DELETE /api/users/:id  (admin)
const deleteUser = async (req, res) => {
    try {
        if (req.params.id === String(req.user._id)) {
            return res.status(400).json({ message: 'You cannot delete your own account.' });
        }
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found.' });
        res.json({ message: 'User deleted.' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = { getUsers, createUser, updateUser, deleteUser };
