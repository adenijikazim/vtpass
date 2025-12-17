const express = require('express')
const { getDataVariations, buyDataBundles } = require('../controller/dataController')
const dataRouter = express.Router()

dataRouter.get('/variations/:network', getDataVariations)
dataRouter.post('/buyData', buyDataBundles)

module.exports = dataRouter