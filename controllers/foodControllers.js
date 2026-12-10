const foodModel = require('../models/foodSchema');

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const Foods = async (req, res) => {
  try {
    const data = await foodModel.find().sort({ name: 1 });
    return res.status(200).json(data);
  } catch (err) {
    console.error('Foods error:', err);
    return res.status(500).json({ message: 'Server failed to load foods' });
  }
};

const Search = async (req, res) => {
  const userFood = (req.params.name || '').trim();
  try {
    if (!userFood) {
      const allFoods = await foodModel.find().sort({ name: 1 });
      return res.status(200).json(allFoods);
    }
    const data = await foodModel.find({
      name: { $regex: escapeRegex(userFood), $options: 'i' },
    });
    return res.status(200).json(data);
  } catch (err) {
    console.error('Search error:', err);
    return res.status(500).json({ message: 'Server failed to search foods' });
  }
};

const AddNewFood = async (req, res) => {
  try {
    const data = await foodModel.create(req.body);
    return res.status(201).json({
      message: 'Food Item Added Successfully',
      food: data,
    });
  } catch (err) {
    if (err.name === 'ValidationError' || err.name === 'CastError') {
      const firstErr = err.errors
        ? Object.values(err.errors)[0]?.message
        : err.message;
      return res.status(400).json({ message: firstErr || 'Invalid food data' });
    }
    console.error('AddNewFood error:', err);
    return res.status(500).json({ message: 'Server Failed to Load' });
  }
};

module.exports = { Foods, Search, AddNewFood };
