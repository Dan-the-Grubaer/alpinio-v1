const express = require('express');
const clientController = require('../controllers/clientController');
const { requireAuth, checkUser } = require('../middleware/authMiddleware');


const router = express.Router();

router.post('/addclient', clientController.newClient_post);
router.get('/addclient', requireAuth, clientController.newClient_get);
router.get('/searchclients', requireAuth, clientController.searchClient_get);
router.get('/clientdetails', requireAuth, clientController.clientDetails_get);
router.post('/getclients', clientController.getClient_post);
router.post('/sendClientId', clientController.sendClient_Id);
router.post('/updateClient', clientController.updateClient_post);
router.get('/getclientdata', clientController.getClientData_get);



module.exports = router;