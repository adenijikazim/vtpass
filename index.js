require('dotenv').config()
const express = require('express')

const sequelize = require('./db')
const dataRouter = require('./Routes/dataRoutes')
const airtimeRouter = require('./Routes/airtimeRoutes')
const electricityRouter = require('./Routes/electricityRoutes')

const app = express()

app.use(express.json)

app.use ('/api/data', dataRouter)
app.use('/api/airtime', airtimeRouter)
app.use('/api/eletricity', electricityRouter)


app.get('/', (req, res) => {    
    res.send('Hello, World!')
})


sequelize.sync().then(() => {
    console.log('Database connected successfully.')
}).catch((err) => {
    console.error('Unable to connect to the database:', err)
})


app.listen(3000, () => {
  console.log('Server is running on port 3000')
})