const Booking = require('../models/bookings');
const config = require('../config.json');


module.exports.createBooking_get = (req, res) => {
    res.render('createbooking');
}

module.exports.editBooking_get = (req, res) => {
    res.render('editbooking');
}

module.exports.getBooking_post = async (req, res) => {
    const { 
        guest, 
        persons, 
        arrival, 
        departure, 
        room, 
        price, 
        traces,
        booked
     } = req.body;
    console.log(req.body);
    try {
        const booking = await Booking.create({ 
            guest, 
            persons, 
            arrival, 
            departure, 
            room, 
            price, 
            traces,
            booked});
        res.status(201).json({ booking: booking._id });
        
    } catch (err) {
        console.log(err);
    }
}

module.exports.displayBooking_get = async (req, res) => {
    const bookings = await Booking.find();
    console.log(bookings);
    res.json(bookings);
}

module.exports.showConfig_get = (req, res) => {
    res.json(config);
}