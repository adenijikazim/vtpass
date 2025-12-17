const {DataTypes} = require('sequelize')
const sequelize  = require('../db')


const dataSubscription  = sequelize.define('dataBundle', {
    phone:{
        type:DataTypes.STRING,
        allownull:false

    },
    network:{
        type:DataTypes.ENUM('MTN', 'AIRTEL','GLO','MOBILE'),
        allownull:false

    },
    variationCode:{
        type:DataTypes.STRING,
        allownull:false
    },
    amount:{
        type:DataTypes.INTEGER,
        allownull:false

    },

    requestId:{
        type:DataTypes.STRING,
        allownull:false
    

    },
    status:{
        type:DataTypes.ENUM('PENDING',"ACTIVATED"),
        default:"PENDING"

    },providerRef:{
        type:DataTypes.STRING

    }
    
})

module.exports = dataSubscription