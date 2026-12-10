const sequelize = require('./database');

async function testDatabase() {
    try {
        await sequelize.authenticate();
        console.log('Database connected successfully!');
    } catch (error) {
        console.log('Connection failed:', error.message);
    }
}

testDatabase();

