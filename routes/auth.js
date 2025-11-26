const router = require('express').Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');

router.post('/login', async (req, res) => {
  const { email, password, isAdmin } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });

  if (isAdmin && user.role !== "admin") {
    return res.status(403).json({ error: "Not an admin" });
  }

  res.json({
    id: user._id,
    email: user.email,
    username: user.username,
    role: user.role,
    status: user.status
  });
});

module.exports = router;

