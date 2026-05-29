const express = require('express');
const router = express.Router();
const tripController = require('../controllers/tripController');
const authMiddleware = require('../middleware/authMiddleware');

router.get('/share/:token', tripController.getSharedTrip);

router.use(authMiddleware);

router.post('/', tripController.createTrip);
router.get('/', tripController.getTrips);
router.get('/:id', tripController.getTripById);
router.put('/:id', tripController.updateTrip);
router.delete('/:id', tripController.deleteTrip);
router.post('/:id/share', tripController.shareTrip);
router.post('/:id/invite', tripController.inviteMember);

module.exports = router;
