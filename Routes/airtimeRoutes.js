const express = require('express')
const buyAirtime = require('../controller/airtimeController')
const airtimeRouter = express.Router()


airtimeRouter.post('/buy',buyAirtime )

module.exports = airtimeRouter