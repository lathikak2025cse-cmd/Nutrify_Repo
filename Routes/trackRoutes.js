const express = require('express');
const router = express.Router();

 
const{MyTrack, TrackOnDate, AddToTrack}   = require('../controllers/trackControllers')
const{middleware} =require('../middleware/AuthMiddleware')

router.post("/mytrack/:id/:date",middleware,AddToTrack)
router.get("/mytrack",middleware,MyTrack)
router.get("/addfoodTrack",middleware,TrackOnDate)

module.exports = router;