const mongoose = require('mongoose');
const { isEmail } = require('validator');

const clientSchema = new mongoose.Schema({
    surname: {
        type: String,
        required: [true, 'Bitte geben Sie einen Nachnamen ein'],
    },
    firstname: {
        type: String,
    },
    address: {
        type: String,
    },
    zipcode: {
        type: String,
    
    },
    city: {
        type: String,
    },
    country: {
        type: String,
    },
    email: {
        type: String,
        unique: true,
        lowercase: true,
        validate: [isEmail, 'Bitte geben Sie eine gültige E-mailadresse ein']
    },
    birthdate: {
        type: String,
    },
    idnumber: {
        type: String,
    },
    nationality: {
        type: String,
    },
    notices: {
        type: [String],
    },
    history: {
        type: [String],
    },
    
});

// Funktion nachdem ein doc auf der DB gespeichert wird

clientSchema.post('save', function (doc, next) {
    console.log('new client was created', doc);
    next();
});

const Client = mongoose.model('client', clientSchema);

module.exports = Client;