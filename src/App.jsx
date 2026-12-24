

import { useState, useEffect } from 'react'
import './App.css'
import navyTop from './assets/top1.jpeg'
import creamTrousers from './assets/pants1.avif'
import heels from './assets/heels1.jpeg'
import miniHandbag from './assets/handbag.avif'
import earrings from './assets/earrings.webp'
const API_URL = 'https://shopsphere-5des.onrender.com'
const productImages = {
  'top1.jpeg': navyTop,
  'pants1.avif': creamTrousers,
  'heels1.jpeg': heels,
  'handbag.avif': miniHandbag,
  'earrings.webp': earrings
}


function App() {
  const [products, setProducts] = useState([])
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Clothing',
    price: '',
    oldPrice: '',
    image: '',
    description: '',
    stock: 10
  })
  const [loadingProducts, setLoadingProducts] = useState(true)

  useEffect(() => {
    fetch('https://shopsphere-5des.onrender.com/api/products')
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch products')
        }
        return response.json()
      })
      .then(data => {
        console.log('Products received from MongoDB:', data)
        setProducts(data)
      })
      .catch(error => {
        console.error('Product fetching error:', error)
      })
      .finally(() => {
        setLoadingProducts(false)
      })
  }, [])
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('shopsphere-cart')
    return savedCart ? JSON.parse(savedCart) : []
  })
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [priceFilter, setPriceFilter] = useState('All')
  const [sortOrder, setSortOrder] = useState('default')
  const [showCheckout, setShowCheckout] = useState(false)
  const [customerName, setCustomerName] = useState('')
  const [customerEmail, setCustomerEmail] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [customerAddress, setCustomerAddress] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery')
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [showAdmin, setShowAdmin] = useState(false)
  const [adminKey, setAdminKey] = useState('')
const [showAdminLogin, setShowAdminLogin] = useState(false)
const [adminLoggedIn, setAdminLoggedIn] = useState(false)
  const [orders, setOrders] = useState([])
  const [loadingOrders, setLoadingOrders] = useState(false)
  const [adminError, setAdminError] = useState('')
  const [placingOrder, setPlacingOrder] = useState(false)
  const [orderError, setOrderError] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [selectedImage, setSelectedImage] = useState('')
  const [searchMessage, setSearchMessage] = useState('')
  const [showVisualResults, setShowVisualResults] = useState(false)

  const addToCart = (product) => {
    const productId = product._id || product.id

    setCart(prev => {
      const existing = prev.find(
        item => (item._id || item.id) === productId
      )

      if (existing) {
        return prev.map(item =>
          (item._id || item.id) === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }

      return [...prev, { ...product, quantity: 1 }]
    })
  }


  const handlePlaceOrder = async (e) => {
    e.preventDefault()
    setOrderError('')

    // Ensure every cart item has a MongoDB product ID
    if (cart.some(item => !item._id)) {
      setOrderError(
        'Some products are not connected to the database. Please add products from Featured Products.'
      )
      return
    }

    setPlacingOrder(true)

    try {
      
      const response = await fetch('https://shopsphere-5des.onrender.com/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        
        },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          customerAddress,
          paymentMethod,
          items: cart.map(item => ({
            productId: item._id,
            quantity: item.quantity
          }))
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to place order.')
      }

      setOrderPlaced(true)
      setCart([])

    } catch (error) {
      setOrderError(error.message)
    } finally {
      setPlacingOrder(false)
    }
  }
  const fetchOrders = async () => {
    setLoadingOrders(true)
    setAdminError('')

    try {
      
      const response = await fetch('https://shopsphere-5des.onrender.com/api/orders', {
  headers: {
    'x-admin-key': adminKey
  }
})

      if (!response.ok) {
        throw new Error('Unable to fetch orders')
      }

      const data = await response.json()
      setOrders(data)

    } catch (error) {
      setAdminError(error.message)
    } finally {
      setLoadingOrders(false)
    }
  }
  const handleAdminLogin = async (e) => {
  e.preventDefault()

  try {
    const response = await fetch('https://shopsphere-5des.onrender.com/api/orders', {
      headers: {
        'x-admin-key': adminKey
      }
    })

    if (!response.ok) {
      throw new Error('Incorrect admin password')
    }

    const data = await response.json()
    setOrders(data)
    setAdminLoggedIn(true)
    setShowAdminLogin(false)
    setShowAdmin(true)

  } catch (error) {
    setAdminError(error.message)
  }
}
  // ADD NEW PRODUCT
  const handleAddProduct = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch('https://shopsphere-5des.onrender.com/api/products', {
        method: 'POST',
        headers: {
  'Content-Type': 'application/json',
  'x-admin-key': adminKey
},
        body: JSON.stringify({
          name: newProduct.name,
          category: newProduct.category,
          price: Number(newProduct.price),
          oldPrice: Number(newProduct.oldPrice || 0),
          image: newProduct.image,
          description: newProduct.description,
          stock: Number(newProduct.stock)
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not add product')
      }

      alert('Product added successfully!')

      setNewProduct({
        name: '',
        category: 'Clothing',
        price: '',
        oldPrice: '',
        image: '',
        description: '',
        stock: 10
      })

      const productsResponse = await fetch('https://shopsphere-5des.onrender.com/api/products')
      const productsData = await productsResponse.json()
      setProducts(productsData)

    } catch (error) {
      alert(error.message)
    }
  }

  // DELETE PRODUCT
  const handleDeleteProduct = async (productId) => {
    if (!window.confirm('Are you sure you want to delete this product?')) {
      return
    }

    try {
      const response = await fetch(
        `https://shopsphere-5des.onrender.com/api/products/${productId}`,
        {
  method: 'DELETE',
  headers: {
    'x-admin-key': adminKey
  }
}
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Could not delete product')
      }

      setProducts(prev => prev.filter(product => product._id !== productId))
      alert('Product deleted successfully!')

    } catch (error) {
      alert(error.message)
    }
  }


  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      const response = await fetch(
        `https://shopsphere-5des.onrender.com/api/orders/${orderId}/status`,
        {
          method: 'PUT',
         
          headers: {
  'Content-Type': 'application/json',
  'x-admin-key': adminKey
},
          body: JSON.stringify({ status: newStatus })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Status update failed')
      }

      setOrders(prev =>
        prev.map(order =>
          order._id === orderId ? data.order : order
        )
      )

    } catch (error) {
      setAdminError(error.message)
    }
  }

  const handleImageUpload = (event) => {
    const file = event.target.files[0]

    if (file) {
      const imagePreview = URL.createObjectURL(file)
      setSelectedImage(imagePreview)
      setImageUrl('')
      setSearchMessage('')
    }

    setShowVisualResults(false)
  }


  const handleVisualSearch = () => {
    if (!selectedImage && !imageUrl.trim()) {
      setSearchMessage('Please upload an image or paste an image link.')

      return
    }

    setSelectedImage(imageUrl.trim() || selectedImage)
    setShowVisualResults(true)
    setSearchMessage('Here are some sample style recommendations!')
  }

  const updateQuantity = (productId, change) => {
    setCart(prev =>
      prev
        .map(item =>
          (item._id || item.id) === productId
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter(item => item.quantity > 0)
    )
  }

  useEffect(() => {
    localStorage.setItem('shopsphere-cart', JSON.stringify(cart))
  }, [cart])
  const filteredProducts = products
    .filter(product =>
      (category === 'All' || product.category === category) &&
      product.name.toLowerCase().includes(search.toLowerCase()) &&
      (priceFilter === 'All' || product.price <= Number(priceFilter))
    )
    .sort((a, b) => {
      if (sortOrder === 'low-high') return a.price - b.price
      if (sortOrder === 'high-low') return b.price - a.price
      return 0
    })

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <>
    {showAdminLogin && (
  <div className="admin-login-overlay">
    <form className="admin-login-box" onSubmit={handleAdminLogin}>
      <h2>Admin Login</h2>

      <input
        type="password"
        placeholder="Enter Admin Password"
        value={adminKey}
        onChange={(e) => setAdminKey(e.target.value)}
        required
      />

      {adminError && <p className="error-message">{adminError}</p>}

      <button type="submit">Login</button>

      <button
        type="button"
        onClick={() => {
          setShowAdminLogin(false)
          setAdminError('')
          setAdminKey('')
        }}
      >
        Cancel
      </button>
    </form>
  </div>
  
)}
    <div className="app">

      <div className="announcement">
        Free shipping on orders above ₹1,499 | Shop your favourites!
      </div>

      <header className="navbar">
        <a href="#" className="brand">Shop<span>Sphere.</span></a>

        <nav>
          <a href="#home">Home</a>
          <a href="#products">Shop</a>
          <a href="#categories">Categories</a>
        </nav>

        <div className="nav-actions">
          <a href="#products" className="search-link">Explore</a>
          <button className="cart-button" onClick={() => document.getElementById('cart')?.scrollIntoView({ behavior: 'smooth' })}>
            🛒 Cart ({cartCount})
          </button>
          <button
  className="cart-button"
  onClick={() => setShowAdminLogin(true)}
>
  Admin Dashboard
</button>
        </div>
      </header>

      <main>

        
{showAdmin && (
  <section className="cart-section admin-dashboard">

    {/* Dashboard Header */}
    <div className="admin-header">
      <h2>ShopSphere Admin Dashboard</h2>

      <button
        className="remove-button"
        onClick={() => setShowAdmin(false)}
      >
        Close Dashboard
      </button>
    </div>

    {/* Dashboard Statistics */}
    <div className="admin-stats">
      <div className="stat-card">
        <h3>Total Products</h3>
        <p>{products.length}</p>
      </div>

      <div className="stat-card">
        <h3>Total Orders</h3>
        <p>{orders.length}</p>
      </div>

      <div className="stat-card">
        <h3>Total Order Value</h3>
        <p>
          ₹{orders
            .filter(order => order.status !== 'Cancelled')
            .reduce((total, order) => total + order.totalAmount, 0)
            .toLocaleString('en-IN')}
        </p>
      </div>
    </div>

    {/* Product Management */}
    <div className="admin-management-grid">

      {/* Add Product */}
      <div className="admin-add-product">
        <h3>Add New Product</h3>

        <form onSubmit={handleAddProduct}>
          <input
            type="text"
            placeholder="Product Name"
            value={newProduct.name}
            onChange={e =>
              setNewProduct({ ...newProduct, name: e.target.value })
            }
            required
          />

          <select
            value={newProduct.category}
            onChange={e =>
              setNewProduct({ ...newProduct, category: e.target.value })
            }
          >
            <option value="Clothing">Clothing</option>
            <option value="Footwear">Footwear</option>
            <option value="Accessories">Accessories</option>
          </select>

          <input
            type="number"
            placeholder="Price"
            value={newProduct.price}
            onChange={e =>
              setNewProduct({ ...newProduct, price: e.target.value })
            }
            required
          />

          <input
            type="number"
            placeholder="Old Price"
            value={newProduct.oldPrice}
            onChange={e =>
              setNewProduct({ ...newProduct, oldPrice: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Image filename"
            value={newProduct.image}
            onChange={e =>
              setNewProduct({ ...newProduct, image: e.target.value })
            }
          />

          <input
            type="text"
            placeholder="Description"
            value={newProduct.description}
            onChange={e =>
              setNewProduct({ ...newProduct, description: e.target.value })
            }
          />

          <input
            type="number"
            placeholder="Stock"
            value={newProduct.stock}
            onChange={e =>
              setNewProduct({ ...newProduct, stock: e.target.value })
            }
            required
          />

          <button type="submit">Add Product</button>
        </form>
      </div>

      {/* Manage Products */}
      <div className="admin-manage-products">
        <h3>Manage Products</h3>

        {products.map(product => (
          <div className="admin-product-row" key={product._id}>
            <div>
              <strong>{product.name}</strong>
              <p>{product.category} | ₹{product.price}</p>
              <p>Stock: {product.stock}</p>
            </div>

            <button
              onClick={() => handleDeleteProduct(product._id)}
              className="delete-product-btn"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

    </div>

    {/* Customer Orders */}
    <div className="admin-orders">
      <h3>Customer Orders</h3>

      {loadingOrders && <p>Loading orders...</p>}

      {adminError && <p className="empty">{adminError}</p>}

      {!loadingOrders && orders.length === 0 && (
        <p>No orders found.</p>
      )}

      {orders.map(order => (
        <div className="cart-item" key={order._id}>
          <div>
            <h3>{order.customerName}</h3>
            <p>{order.customerEmail}</p>
            <p>{order.customerPhone}</p>
            <p>{order.customerAddress}</p>

            <strong>Products:</strong>

            {order.items.map((item, index) => (
              <p key={index}>
                {item.name} × {item.quantity}
              </p>
            ))}

            <p>Payment: {order.paymentMethod}</p>
            <p>Status: {order.status}</p>

            <select
              value={order.status}
              onChange={e =>
                updateOrderStatus(order._id, e.target.value)
              }
            >
              <option value="Pending">Pending</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <strong>
            ₹{order.totalAmount.toLocaleString('en-IN')}
          </strong>
        </div>
      ))}
    </div>

  </section>
)}

        <section className="hero" id="home">
          <div className="hero-content">
            <span className="tag">NEW COLLECTION 2026</span>
            <h1>Discover Your<br />Own <span>Style.</span></h1>
            <p>Explore our latest collection of fashion, electronics and everyday essentials. Quality products at prices you'll love.</p>
            <a href="#products" className="shop-button">Explore Products →</a>
          </div>
          <div className="hero-art">
            <div className="hero-circle"></div>
            <div className="hero-emoji">🛍️</div>
            <div className="floating-card">✨ Your style, your choice</div>
          </div>
        </section>

        <section className="visual-search" id="visual-search">
          <div className="visual-search-content">
            <span className="tag">YOUR STYLE, YOUR WAY</span>

            <h2>Found an outfit you love?</h2>

            <p>
              Upload a Pinterest screenshot or paste an image link.
              Discover similar products across ShopSphere.
            </p>

            <div className="upload-area">
              <span className="upload-icon">📸</span>

              <h3>Upload your inspiration</h3>

              <p>Choose an outfit image from your device</p>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
              />

              <div className="or-divider">OR</div>

              <input
                type="url"
                placeholder="Paste your image URL here..."
                value={imageUrl}
                onChange={(e) => {
                  setImageUrl(e.target.value)
                  setSelectedImage('')
                  setSearchMessage('')
                }}
              />

              <button
                className="visual-search-button"
                onClick={handleVisualSearch}
              >
                Find Similar Styles →
              </button>

              {selectedImage && (
                <div className="image-preview">
                  <h4>Your selected inspiration</h4>
                  <img src={selectedImage} alt="Selected outfit inspiration" />
                </div>
              )}

              {searchMessage && (
                <p className="search-message">{searchMessage}</p>
              )}
            </div>
          </div>
        </section>

        {showVisualResults && (
          <section className="visual-results">
            <span className="tag">STYLE DISCOVERY</span>
            <h2>Explore Your Inspired Look</h2>
            <p>Here are some sample products you might love.</p>

            <div className="product-grid">
              {[
                {
                  id: 7,
                  name: 'Elegant Navy Top',
                  category: 'Fashion',
                  price: 899,
                  oldPrice: 1299,
                  image: navyTop
                },
                {
                  id: 8,
                  name: 'Cream Wide Leg Trousers',
                  category: 'Fashion',
                  price: 1199,
                  oldPrice: 1599,
                  image: creamTrousers
                },
                {
                  id: 9,
                  name: 'Elegant Heels',
                  category: 'Footwear',
                  price: 999,
                  oldPrice: 1499,
                  image: heels
                },
                {
                  id: 10,
                  name: 'Elegant Mini Handbag',
                  category: 'Accessories',
                  price: 999,
                  oldPrice: 1499,
                  image: miniHandbag
                },

                {
                  id: 11,
                  name: 'earrings',
                  category: 'Accessories',
                  price: 49,
                  image: earrings
                }

              ].map(product => (
                <article className="product-card" key={product._id}>
                  <div className="product-image">

                    <img
                      src={product.image}
                      alt={product.name}
                      className="product-photo"
                    />


                  </div>

                  <div className="product-info">
                    <span className="product-category">
                      {product.category}
                    </span>

                    <h3>{product.name}</h3>

                    <div className="price">
                      ₹{product.price}
                      <del>₹{product.oldPrice}</del>
                    </div>

                    <button
                      className="add-button"
                      onClick={() => addToCart(product)}
                    >
                      + Add to Cart
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}


        <section className="categories" id="categories">
          <div className="section-heading">
            <div>
              <span className="tag">EXPLORE</span>
              <h2>Shop by Category</h2>
            </div>
          </div>
          <div className="category-list">
            {['All', 'Clothing', 'Footwear', 'Accessories'].map(cat => (
              <button
                key={cat}
                className={category === cat ? 'category active' : 'category'}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        <section className="products-section" id="products">
          <div className="section-heading">
            <div>
              <span className="tag">OUR COLLECTION</span>
              <h2>Featured Products</h2>
            </div>
            <span className="product-count">{filteredProducts.length} Products</span>
          </div>

          <div className="search-box">
            <span>🔍</span>
            <input
              type="text"
              placeholder="Search for products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="filter-controls">

            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
            >
              <option value="All">All Prices</option>
              <option value="1000">Under ₹1,000</option>
              <option value="2000">Under ₹2,000</option>
              <option value="3000">Under ₹3,000</option>
              <option value="5000">Under ₹5,000</option>
            </select>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <option value="default">Default Sorting</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
            </select>

          </div>


          <div className="product-grid">
            {filteredProducts.map(product => (
              <article className="product-card" key={product._id}>
                <div className="product-image">

                  {product.oldPrice > product.price && (
                    <span className="discount">
                      {Math.round((1 - product.price / product.oldPrice) * 100)}% OFF
                    </span>
                  )}

                  {productImages[product.image] ? (
                    <img
                      src={productImages[product.image]}
                      alt={product.name}
                      className="product-photo"
                    />
                  ) : (
                    <span className="product-emoji">🛍️</span>
                  )}

                </div>

                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3>{product.name}</h3>

                  <div className="price">
                    ₹{product.price.toLocaleString('en-IN')}
                    {product.oldPrice > 0 && (
                      <del>₹{product.oldPrice.toLocaleString('en-IN')}</del>
                    )}
                  </div>

                  <button className="add-button" onClick={() => addToCart(product)}>
                    + Add to Cart
                  </button>


                </div>
              </article>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <p className="empty">No products found. Try another search.</p>
          )}
        </section>


        <section className="cart-section" id="cart">
          <div className="section-heading">
            <div>
              <span className="tag">YOUR SELECTION</span>
              <h2>Shopping Cart</h2>
            </div>
          </div>

          {cart.length === 0 ? (
            <p className="empty">Your cart is empty. Start shopping!</p>
          ) : (
            <>
              {cart.map(item => (
                <div className="cart-item" key={item._id || item.id}>


                  <span>{item.name}</span>

                  <div className="quantity-controls">
                    <button onClick={() => updateQuantity(item._id, -1)}>
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => updateQuantity(item._id, 1)}>
                      +
                    </button>
                  </div>

                  <strong>
                    ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                  </strong>

                  <button
                    className="remove-button"
                    onClick={() => setCart(prev =>
                      prev.filter(p =>
                        (p._id || p.id) !== (item._id || item.id)
                      )
                    )}
                  >
                    Remove
                  </button>
                </div>
              ))}

              <h3 className="cart-total">
                Total: ₹{cart.reduce(
                  (sum, item) => sum + item.price * item.quantity, 0
                ).toLocaleString('en-IN')}
              </h3>

              <button
                className="checkout-button"
                onClick={() => {
                  setShowCheckout(true)
                  setOrderPlaced(false)
                }}
              >
                Proceed to Checkout →
              </button>
            </>
          )}
        </section>
        {showCheckout && (
          <section className="checkout-section">
            <h2>Customer Checkout</h2>
            <p>Please enter your delivery details.</p>


            <form onSubmit={handlePlaceOrder}>

              <input
                type="text"
                placeholder="Full Name"
                value={customerName}
                onChange={e => setCustomerName(e.target.value)}
                required
              />

              <input
                type="email"
                placeholder="Email Address"
                value={customerEmail}
                onChange={e => setCustomerEmail(e.target.value)}
                required
              />

              <input
                type="tel"
                placeholder="Phone Number"
                value={customerPhone}
                onChange={e => setCustomerPhone(e.target.value)}
                required
              />

              <textarea
                placeholder="Complete Delivery Address"
                value={customerAddress}
                onChange={e => setCustomerAddress(e.target.value)}
                required
              />

              <h3>Payment Method</h3>

              <select
                value={paymentMethod}
                onChange={e => setPaymentMethod(e.target.value)}
              >
                <option>Cash on Delivery</option>
                <option>Online Payment (Coming Soon)</option>
              </select>

              <h3>Order Total: ₹{cart.reduce(
                (sum, item) => sum + item.price * item.quantity, 0
              ).toLocaleString('en-IN')}</h3>

              <button
                type="submit"
                className="checkout-button"
                disabled={placingOrder}
              >
                {placingOrder ? 'Placing Order...' : 'Place Order →'}
              </button>

              {orderError && (
                <p className="empty">{orderError}</p>
              )}

            </form>

            {orderPlaced && (
              <div className="order-success">
                <h3>Order Details Submitted!</h3>
                <p>Thank you, {customerName}.</p>
                <p>Your demo order has been recorded in this session.</p>
              </div>
            )}
          </section>
        )}

      </main>

      <footer>
        <a href="#" className="brand">Shop<span>Sphere.</span></a>
        <p>Your one-stop destination for everything you love.</p>
        <p>© 2026 ShopSphere. All rights reserved.</p>
      </footer>
    </div>
    </>
  )
}

export default App
