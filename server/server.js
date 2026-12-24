
const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')
require('dotenv').config()

const Productroots = require('./roots/Productroots')
const orderroots = require('./roots/orderroots')

const app = express()



app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://shopsphere-store-2026.netlify.app'
  ],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'x-admin-key']
}))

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

mongoose.connect(process.env.MONGODB_URI, {
  serverSelectionTimeoutMS: 15000
})
.then(() => {
  console.log('MongoDB Connected Successfully!')
})
.catch(error => {
  console.log('MongoDB Connection Failed:', error.message)

  if (error.reason && error.reason.servers) {
    for (const [address, server] of error.reason.servers) {
      console.log('Server:', address)
      console.log('Server Error:', server.error?.message)
    }
  }
})
