const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const ctrl = require('../controllers/certificateController');

router.get('/', protect, ctrl.myCertificates);
router.get('/:id', protect, ctrl.getCertificate);
router.get('/:id/pdf', protect, ctrl.downloadCertificate);

module.exports = router;
