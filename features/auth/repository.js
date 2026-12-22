const User = require('../users/model');

const repository = {
    findByEmail: async (email) => {
        return await User.findOne({ where: { email } });
    },

    findById: async (userId) => User.findByPk(userId),

    update: async (user, data) => user.update(data),

    create: async (data) => {
        return await User.create(data);
    }
};

module.exports = repository;
