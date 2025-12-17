const {DataTypes} = require('sequelize')
const sequelize = require('../db')


const airtime = sequelize.define('airtime', {
   request_id: {
        type:DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    service_id: {
        type: DataTypes.ENUM('MTN','GLO','9MOBILE','AIRTEL'),
        allowNull: false,
    },
 
    amount: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    phone_Number: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
})

module.exports = airtime
