const {DataTypes} = require('sequelize')
const sequelize = require('../db')

const ElectricityBill = sequelize.define('ElectricityBill',{
    phone:{
        type:DataTypes.STRING,
        allowNull:false

    },
    meterNumber:{

        type:DataTypes.INTEGER,
        allowNull:false

    },
    disco:{
        type:DataTypes.ENUM('EKEDC','IBEDC','EKEDP'),
        allowNull:false

    },
    amount:{
        type:DataTypes.FLOAT,
        allowNull:false


    },
    requestID:{
        type:DataTypes.STRING,
        allowNull:false
    },
    status:{
        type:DataTypes.ENUM("PENDING", "SUCCESSFUL"),
        default:'PENDING'

    },
    token:{
        type:DataTypes.STRING,
        allowNull:false

    }
})

module.exports = ElectricityBill