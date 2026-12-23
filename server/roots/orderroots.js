
const express = require('express')
const router = express.Router()
const Order = require('../models/order')
const Product = require('../models/Product')
const adminAuth = require('../middleware/adminAuth')

// CREATE a customer order
router.post('/', async (req, res) => {
  
  try {
    const {
      customerName,
      customerEmail,
      customerPhone,
      customerAddress,
      items,
      paymentMethod
    } = req.body

    if (
      !customerName ||
      !customerEmail ||
      !customerPhone ||
      !customerAddress ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        message: 'Please provide all required order details.'
      })
    }

    let totalAmount = 0
    const orderItems = []

    for (const item of items) {
      if (!item.productId || !Number.isInteger(item.quantity) || item.quantity < 1) {
        return res.status(400).json({
          message: 'Invalid product or quantity.'
        })
      }

      const product = await Product.findById(item.productId)

      if (!product) {
        return res.status(404).json({
          message: 'A product was not found.'
        })
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}.`
        })
      }

      totalAmount += product.price * item.quantity

      orderItems.push({
        productId: product._id.toString(),
        name: product.name,
        price: product.price,
        quantity: item.quantity
      })
    }

    const order = await Order.create({
      customerName,
      customerEmail,
      customerPhone,
      customerAddress,
      items: orderItems,
      totalAmount,
      paymentMethod: paymentMethod || 'Cash on Delivery'
    })

    res.status(201).json({
      success: true,
      message: 'Order created successfully!',
      order
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// UPDATE order status

  router.put('/:id/status', adminAuth, async (req, res) => {
  try {
    const { status } = req.body

    const allowedStatuses = [
      'Pending',
      'Processing',
      'Shipped',
      'Delivered',
      'Cancelled'
    ]

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: 'Invalid order status.'
      })
    }

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )

    if (!order) {
      return res.status(404).json({
        message: 'Order not found.'
      })
    }

    res.json({
      success: true,
      message: 'Order status updated!',
      order
    })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET all orders (temporary development endpoint)
router.get('/', adminAuth, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 })
    res.json(orders)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
