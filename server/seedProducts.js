
const mongoose = require('mongoose')
require('dotenv').config()

const Product = require('./models/Product')

const products = [
  {
    name: 'Elegant Navy Top',
    category: 'Clothing',
    price: 899,
    oldPrice: 1299,
    image: 'top1.jpeg',
    description: 'Elegant navy blue top for everyday style.',
    stock: 10
  },
  {
    name: 'Cream Wide Leg Trousers',
    category: 'Clothing',
    price: 1199,
    oldPrice: 1599,
    image: 'pants1.avif',
    description: 'Stylish cream wide leg trousers.',
    stock: 10
  },
  {
    name: 'Elegant Heels',
    category: 'Footwear',
    price: 999,
    oldPrice: 1499,
    image: 'heels1.jpeg',
    description: 'Elegant heels for a stylish look.',
    stock: 8
  },
  {
    name: 'Elegant Mini Handbag',
    category: 'Accessories',
    price: 999,
    oldPrice: 1499,
    image: 'handbag.avif',
    description: 'Elegant mini handbag.',
    stock: 12
  },
  {
    name: 'Earrings',
    category: 'Accessories',
    price: 49,
    oldPrice: 0,
    image: 'earrings.webp',
    description: 'Beautiful everyday earrings.',
    stock: 20
  }
]

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('MongoDB Connected')

    // Remove only the four earlier sample products
    await Product.deleteMany({
      name: {
        $in: [
          'Navy Blue Top',
          'Cream Trousers',
          'Elegant Heels',
          'Mini Handbag'
        ]
      }
    })

    // Add the five confirmed products
    for (const product of products) {
      await Product.updateOne(
        { name: product.name },
        { $set: product },
        { upsert: true }
      )
    }

    console.log('Five ShopSphere products added successfully!')

    const allProducts = await Product.find()
    console.log('Products in database:', allProducts.length)

  } catch (error) {
    console.log('Seeding error:', error.message)
  } finally {
    await mongoose.disconnect()
  }
}

seedProducts()
