const sequelize = require('./database');
const express = require('express');
const app = express();
require('./features/associations');

app.use(express.json());
const routes = {
  roles: require('./features/roles/routes'),
  users: require('./features/users/routes'),
  categories: require('./features/categories/routes'),
  tickets: require('./features/tickets/routes'),
  messages: require('./features/messages/routes'),
  attachments: require('./features/attachments/routes'),
  notifications: require('./features/notifications/routes'),
  'ticket-history': require('./features/ticket_history/routes'),
  'audit-logs': require('./features/audit_logs/routes'),
  'ticket-assignments': require('./features/ticket_assignments/routes'),
};
for (const [path, router] of Object.entries(routes)) app.use(`/${path}`, router);

const PORT = 3000;
if (require.main === module) {
  sequelize.authenticate().then(() => {
    console.log('Database connected successfully');
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
  }).catch(() => {
    console.error('Database connection failed. Check database availability and .env configuration.');
    process.exitCode = 1;
  });
}
module.exports = app;
