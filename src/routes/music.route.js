const express = require('express');
const musicController = require('../controllers/music.contoller');
const authMiddleware = require('../middlewares/auth.middleware');
const multer = require('multer'); //

const upload = multer({
    storage: multer.memoryStorage()
});

const router = express.Router();

router.post('/upload', authMiddleware.authArtist, upload.single('music'), musicController.createMusic);
router.get('/', musicController.getAllMusic);

module.exports = router;