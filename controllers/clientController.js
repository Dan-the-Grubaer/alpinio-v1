const { model } = require('mongoose');
const Client = require('../models/client');
const fs = require('fs');
let arr = [];




module.exports.searchClient_get = (req, res) => {
    res.render('searchclients');
}

module.exports.getClient_post = async (req, res) => {
    let payload = req.body.payload.trim();
    let search = await Client.find({surname: {$regex: new RegExp('^'+payload+'.*','i')}}).exec();
    //Limit Search Results to 10
    search = search.slice(0, 10);
    res.send({payload: search});
}

module.exports.sendClient_Id = async (req, res) => {
    let data = req.body; 
   console.log(data);



    fs.writeFile('./public/data/data.json', JSON.stringify(data, null, 2), function (err) {
        if(err) {
           console.error(err);
            return;
        }
        console.log('zwischengespeichert');
    });

    /**fetch('/data/data.json', {
        method: 'post',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(find)
    }).then((text) => {
        console.log(text);
    }).catch((error) => {
        console.log('Error:', error);
    })**/
   
    
    
}

module.exports.updateClient_post = async (req, res) => {
    let data = req.body;
    console.log(data);
   
    await Client.updateOne({_id: data._id}, {$push: {notices: data.notice}});
    
    res.send({status: 'success'});
}

module.exports.clientDetails_get = (req, res) => {
    res.render('clientdetails');
    
}


module.exports.newClient_get = (req, res) => {
    res.render('addclient');
}

module.exports.getClientData_get = async (req, res) => {
    const data = await Client.find({}).exec();
    res.json(data);
}

module.exports.newClient_post = async (req, res) => {

    const { surname, 
        firstname, 
        address, 
        zipcode, 
        city, 
        country, 
        email, 
        birthdate, 
        idnumber,
        nationality,    
        } = req.body;
        //console.log(req.body);
    try {
        const client = await Client.create({ 
            surname, 
            firstname, 
            address, 
            zipcode, 
            city, 
            country, 
            email,
            birthdate, 
            idnumber,
            nationality
         });
        

        res.status(201).json({ client: client._id });
    } catch (err) {
        console.log(err);
    }
    
}


