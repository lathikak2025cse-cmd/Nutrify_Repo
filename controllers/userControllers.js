const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userSchema');

const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET || process.env.secret_Key;
  if (!secret) {
    throw new Error('JWT secret is not configured');
  }
  return secret;
};

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const Register = async (req, res) => {
  try {
    const { name, age, email, password, height, weight, role } = req.body || {};

    if (!name || String(name).trim().length < 3) {
      return res.status(400).json({ message: 'Name must be at least 3 characters long' });
    }
    const ageNum = Number(age);
    if (!Number.isFinite(ageNum) || ageNum < 16) {
      return res.status(400).json({ message: 'Age must be at least 16' });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim())) {
      return res.status(400).json({ message: 'Please provide a valid email address' });
    }
    if (!password || String(password).length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters long' });
    }
    const heightNum = Number(height);
    if (!Number.isFinite(heightNum) || heightNum <= 0) {
      return res.status(400).json({ message: 'Height must be a positive number' });
    }
    const weightNum = Number(weight);
    if (!Number.isFinite(weightNum) || weightNum <= 0) {
      return res.status(400).json({ message: 'Weight must be a positive number' });
    }

    const normalizedRole = role || 'user';
    if (!['user', 'admin'].includes(normalizedRole)) {
      return res.status(400).json({ message: 'Role must be either user or admin' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const existing = await userModel.findOne({
      email: new RegExp(`^${escapeRegex(normalizedEmail)}$`, 'i'),
    });
    if (existing) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    const hashedPassword = await bcrypt.hash(String(password), 10);

    await userModel.create({
      name: String(name).trim(),
      age: ageNum,
      email: normalizedEmail,
      password: hashedPassword,
      height: heightNum,
      weight: weightNum,
      role: normalizedRole,
    });

    return res.status(201).json({ message: 'User Created Successfully' });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'Email already registered' });
    }
    if (err.name === 'ValidationError') {
      const firstErr = Object.values(err.errors)[0]?.message || 'Invalid registration data';
      return res.status(400).json({ message: firstErr });
    }
    console.error('Register error:', err);
    return res.status(500).json({ message: 'Server failed to register user' });
  }
};

const Login = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const trimmedEmail = String(email).trim();
    const user = await userModel.findOne({
      email: new RegExp(`^${escapeRegex(trimmedEmail)}$`, 'i'),
    });

    if (!user) {
      return res.status(401).json({ message: 'User not found' });
    }

    const isMatch = await bcrypt.compare(String(password), user.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Incorrect password' });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role, email: user.email },
      getJwtSecret(),
      { expiresIn: '7d' }
    );

    return res.status(200).json({
      message: 'User Login Success',
      Token: token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        age: user.age,
        height: user.height,
        weight: user.weight,
      },
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ message: 'Server failed to log in' });
  }
};

const GetAllUsers = async (req, res) => {
  try {
    const users = await userModel.find().select('-password').sort({ createdAt: -1 });
    return res.status(200).json(users);
  } catch (err) {
    console.error('GetAllUsers error:', err);
    return res.status(500).json({ message: 'Server failed to load users' });
  }
};

const GetProfile = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.status(200).json(user);
  } catch (err) {
    console.error('GetProfile error:', err);
    return res.status(500).json({ message: 'Server failed to load profile' });
  }
};

const UpdateProfile = async (req, res) => {
  try {
    const { name, age, height, weight } = req.body || {};
    const updates = {};

    if (name !== undefined) {
      if (String(name).trim().length < 3) {
        return res.status(400).json({ message: 'Name must be at least 3 characters long' });
      }
      updates.name = String(name).trim();
    }
    if (age !== undefined) {
      const ageNum = Number(age);
      if (!Number.isFinite(ageNum) || ageNum < 16) {
        return res.status(400).json({ message: 'Age must be at least 16' });
      }
      updates.age = ageNum;
    }
    if (height !== undefined) {
      const heightNum = Number(height);
      if (!Number.isFinite(heightNum) || heightNum <= 0) {
        return res.status(400).json({ message: 'Height must be a positive number' });
      }
      updates.height = heightNum;
    }
    if (weight !== undefined) {
      const weightNum = Number(weight);
      if (!Number.isFinite(weightNum) || weightNum <= 0) {
        return res.status(400).json({ message: 'Weight must be a positive number' });
      }
      updates.weight = weightNum;
    }

    const updated = await userModel
      .findByIdAndUpdate(req.user.id, updates, { new: true, runValidators: true })
      .select('-password');

    if (!updated) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({
      message: 'Profile updated successfully',
      user: updated,
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      const firstErr = Object.values(err.errors)[0]?.message || 'Invalid profile data';
      return res.status(400).json({ message: firstErr });
    }
    console.error('UpdateProfile error:', err);
    return res.status(500).json({ message: 'Server failed to update profile' });
  }
};

module.exports = { Register, Login, GetAllUsers, GetProfile, UpdateProfile };