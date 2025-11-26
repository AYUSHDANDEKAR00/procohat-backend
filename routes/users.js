const router = require('express').Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');


router.post('/', async (req, res) => {
  const { username, email, role } = req.body;

  const passwordHash = await bcrypt.hash("password123", 10);

  const user = await User.create({
    username,
    email,
    role,
    passwordHash,
    status: "Pending"
  });

  res.json(user);
});


router.get('/', async (req, res) => {
  const users = await User.find();
  res.json(users);
});

router.get('/pending', async (req, res) => {
  const users = await User.find({ status: "Pending" });
  res.json(users);
});


router.post('/:id/approve', async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { status: "Approved", rejectionReason: "" },
    { new: true }
  );
  res.json(user);
});

router.post('/create-admin', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ error: "Admin already exists" });


    const passwordHash = await bcrypt.hash(password, 10);

    const admin = await User.create({
      username,
      email,
      role: "admin",
      passwordHash,
      status: "Approved"
    });

    res.json(admin);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


router.post('/:id/reject', async (req, res) => {
  const { reason } = req.body;
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { status: "Rejected", rejectionReason: reason },
    { new: true }
  );
  res.json(user);
});

module.exports = router;
