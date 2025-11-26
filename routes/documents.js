const router = require('express').Router();
const Document = require('../models/Document');


router.post('/', async (req, res) => {
  const { name, approverIds } = req.body;

  const approvers = approverIds.map(id => ({ user: id }));

  const doc = await Document.create({
    name,
    approvers,
    overallStatus: approvers.length ? "InProgress" : "Pending",
    currentIndex: 0
  });

  res.json(doc);
});

router.get('/', async (req, res) => {
  const docs = await Document.find()
    .populate('approvers.user', 'username email');
  res.json(docs);
});


router.post('/:id/approve', async (req, res) => {
  const { userId } = req.body;
  const doc = await Document.findById(req.params.id);

  const idx = doc.currentIndex;
  const approver = doc.approvers[idx];

  if (!approver.user.equals(userId)) {
    return res.status(403).json({ error: 'Not your turn to approve' });
  }

  approver.status = "Approved";
  approver.updatedAt = new Date();

  if (idx + 1 < doc.approvers.length) {
    doc.currentIndex = idx + 1;
  } else {
    doc.overallStatus = "Approved";
  }

  await doc.save();
  res.json(doc);
});


router.get('/for-user/:userId', async (req, res) => {
  try {
    const docs = await Document.find({
      "approvers.user": req.params.userId
    })
    .populate('approvers.user', 'username email');

    res.json(docs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
