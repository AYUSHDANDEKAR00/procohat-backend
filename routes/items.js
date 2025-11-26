const router = require('express').Router();
const Item = require('../models/Item');


router.post('/', async (req, res) => {
    try {
        const item = await Item.create(req.body);
        res.json(item);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});


router.get('/', async (req, res) => {
    const items = await Item.find().sort({ createdAt: -1 });
    res.json(items);
});


router.put('/:id', async (req, res) => {
    const updated = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
});


router.delete('/:id', async (req, res) => {
    await Item.findByIdAndDelete(req.params.id);
    res.json({ success: true });
});

module.exports = router;
