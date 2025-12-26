import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Entry = sequelize.define('Entry', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    text: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    mood: {
        type: DataTypes.STRING,
        defaultValue: 'neutral'
    },
    date: {
        type: DataTypes.STRING,
        defaultValue: () => new Date().toLocaleDateString()
    }
});

export default Entry;