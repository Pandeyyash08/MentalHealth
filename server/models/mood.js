import { DataTypes } from 'sequelize';
import sequelize from '../config/db.js';

const Mood = sequelize.define('Mood', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    moodId: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

export default Mood;