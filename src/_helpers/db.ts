import { Sequelize } from 'sequelize';
import { UserFactory } from '../users/user.model';

const sequelize = new Sequelize('database_name', 'username', 'password', {
    host: 'localhost',
    dialect: 'mysql'
});

export const db = {
    Sequelize,
    sequelize,
    User: UserFactory(sequelize)
};

// Sync database
db.sequelize.sync({ alter: true });