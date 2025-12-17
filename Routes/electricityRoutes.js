const express = require('express')
const { payElectricity, verifyCustomer } = require('../controller/electricityController')
const electricityRouter = express.Router()

electricityRouter.post('/verify', verifyCustomer)
electricityRouter.post('/pay', payElectricity)


module.exports = electricityRouter