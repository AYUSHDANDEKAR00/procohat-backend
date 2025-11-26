const router = require('express').Router();
const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
const fs = require('fs');
const cloudinary = require('../config/cloudinary');
const Gallery = require('../models/Gallery');

router.get('/', async (req, res) => {
  try {
    const gallery = await Gallery.findOne().sort({ createdAt: -1 });
    res.json(gallery || null);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


router.post('/', upload.array('images', 2), async (req, res) => {
  try {
    const urls = [];

   
    for (let file of req.files) {
      const uploaded = await cloudinary.uploader.upload(file.path);
      urls.push(uploaded.secure_url);
      fs.unlinkSync(file.path);
    }

    let gallery = await Gallery.findOne();


    if (!gallery) {
      gallery = await Gallery.create({
        image1Url: urls[0] || null,
        image2Url: urls[1] || null
      });
    } else {
      gallery.image1Url = urls[0] || gallery.image1Url;
      gallery.image2Url = urls[1] || gallery.image2Url;
      await gallery.save();
    }

    res.json(gallery);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
