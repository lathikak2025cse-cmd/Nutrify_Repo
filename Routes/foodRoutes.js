const express = require('express');
const router = express.Router();

const{Foods,Search, AddNewFood}= require('../controllers/foodControllers')

const{middleware, AdminMiddleware}= require('../middleware/AuthMiddleware');


router.get("/foods",middleware,Foods)
router.get("/foods/:name",middleware,Search)
router.post("/addfood",middleware, AdminMiddleware,AddNewFood)

module.exports = router;