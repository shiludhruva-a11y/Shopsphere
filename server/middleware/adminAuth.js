
const adminAuth = (req, res, next) => {
  const adminKey = req.headers['x-admin-key']

  if (!process.env.ADMIN_SECRET) {
    return res.status(500).json({
      message: 'Admin authentication is not configured.'
    })
  }

  if (!adminKey || adminKey !== process.env.ADMIN_SECRET) {
    return res.status(401).json({
      message: 'Unauthorized. Admin access required.'
    })
  }

  next()
}

module.exports = adminAuth
