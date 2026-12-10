const express = require('express');
const router = express.Router();

const {
  Login,
  Register,
  GetAllUsers,
  GetProfile,
  UpdateProfile,
} = require('../controllers/userControllers');
const { loginLimiter, registerLimiter } = require('../middleware/rateLimiter');
const { middleware, AdminMiddleware } = require('../middleware/AuthMiddleware');

router.post('/login', loginLimiter, Login);
router.post('/register', registerLimiter, Register);
router.get('/profile', middleware, GetProfile);
router.put('/profile', middleware, UpdateProfile);
router.get('/', middleware, AdminMiddleware, GetAllUsers);

module.exports = router;