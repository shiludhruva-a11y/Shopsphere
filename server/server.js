
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()

const Productroots = require('./roots/Productroots')
const orderroots = require('./roots/orderroots')

const app = express()

app.use(cors())
app.use(express.json())

// API Routes

app.use('/api/products', Productroots)
console.log('Product route loaded:', typeof Productroots)
app.use('/api/orders', orderroots)

app.get('/', (req, res) => {
  res.send('ShopSphere Backend is Running!')
})

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'ShopSphere API is working!'
  })
})

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB Connected Successfully!'))
  .catch(error => console.log('MongoDB Connection Failed:', error.message))

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`ShopSphere server running on port ${PORT}`)
})
