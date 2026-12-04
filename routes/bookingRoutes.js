const express = require('express');
const bookingController = require('../controllers/bookingController');
const { requireAuth, checkUser } = require('../middleware/authMiddleware');



const router = express.Router();

router.get('/createbooking', requireAuth, bookingController.createBooking_get);
router.post('/createbooking', requireAuth, bookingController.getBooking_post);
router.get('/displaybooking', requireAuth, bookingController.displayBooking_get);
router.get('/showconfig', requireAuth, bookingController.showConfig_get);
router.get('/editbooking', requireAuth, bookingController.editBooking_get);

module.exports = router;