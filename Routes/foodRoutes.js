const express = require('express');
const router = express.Router();

const { Foods, Search, AddNewFood } = require('../controllers/foodControllers');
const { middleware, AdminMiddleware } = require('../middleware/AuthMiddleware');

router.get('/', middleware, Foods);
router.get('/:name', middleware, Search);
router.post('/', middleware, AdminMiddleware, AddNewFood);
router.post('/addfood', middleware, AdminMiddleware, AddNewFood);

module.exports = router;