const express = require('express');
const router = express.Router();

const {
  MyTrack,
  TrackOnDate,
  AddToTrack,
  DeleteTrack,
} = require('../controllers/trackControllers');
const { middleware } = require('../middleware/AuthMiddleware');

router.post('/', middleware, AddToTrack);
router.post('/addfoodTrack', middleware, AddToTrack);
router.get('/mytrack/:id/:date', middleware, TrackOnDate);
router.get('/mytrack/:id', middleware, MyTrack);
router.delete('/:trackId', middleware, DeleteTrack);

module.exports = router;