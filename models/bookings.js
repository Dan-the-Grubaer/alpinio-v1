const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    guest: {
        type: String,
        required: [true, 'Bitte geben Sie einen Nachnamen ein'],
    },

    persons: {
        type: Number,	
        required: [true, 'Bitte geben Sie die Anzahl der Personen ein'],
    },
    arrival: {
        type: String,
        required: [true],
    },
    departure: {
        type: String,
        required: [true],
    },
    room: {
        type: String,
    },
    price: {
        type: String,
    },
    traces: {
        type: [String],
         
    },
    booked: {
        type: Boolean,
        
    },
    
});

// Funktion nachdem ein doc auf der DB gespeichert wird

bookingSchema.post('save', function (doc, next) {
    console.log('new reservation was created', doc);
    next();
});

const Booking = mongoose.model('booking', bookingSchema);

module.exports = Booking;