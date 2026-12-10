const sequelize = require('./database');
const express = require('express');
const app = express();
const rolesRoutes = require('./features/roles/routes');
const usersRoutes = require('./features/users/routes');

app.use(express.json());

app.use('/roles', rolesRoutes);
app.use('/users', usersRoutes);


sequelize
    .sync()
    .then(result => {
        console.log('Database connected successfully');

        app.listen(3000, () =>{
            console.log('server is running on port 3000');
        });
    })
    .catch(err => {
        console.log(err);
    });
