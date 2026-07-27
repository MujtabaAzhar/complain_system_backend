const Notification = require('../models/Notification');

const notify = async (userId, message) => {await Notification.create({ user: userId, message });
};
 module.exports = notify;
