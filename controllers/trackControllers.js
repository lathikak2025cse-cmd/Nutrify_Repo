const mongoose = require('mongoose');
const trackModel = require('../models/trackSchema');

const formatTrackDate = (dateInput) => {
  if (!dateInput) {
    const now = new Date();
    return `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;
  }
  const str = String(dateInput).trim();
  const isoMatch = str.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) {
    return `${Number(isoMatch[3])}/${Number(isoMatch[2])}/${Number(isoMatch[1])}`;
  }
  const slashMatch = str.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (slashMatch) {
    return `${Number(slashMatch[1])}/${Number(slashMatch[2])}/${Number(slashMatch[3])}`;
  }
  const parsed = new Date(str);
  if (Number.isNaN(parsed.getTime())) {
    return null;
  }
  return `${parsed.getDate()}/${parsed.getMonth() + 1}/${parsed.getFullYear()}`;
};

const canAccessUserTracks = (req, targetUserId) =>
  req.user && (String(req.user.id) === String(targetUserId) || req.user.role === 'admin');

const MyTrack = async (req, res) => {
  const id = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'Invalid user ID' });
  }
  if (!canAccessUserTracks(req, id)) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  try {
    const data = await trackModel.findOne({ userId: id }).sort({ createdAt: 1 });
    return res.status(200).json(data);
  } catch (err) {
    console.error('MyTrack error:', err);
    return res.status(500).json({ message: 'Server failed to load' });
  }
};

const TrackOnDate = async (req, res) => {
  const id = req.params.id;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: 'Invalid user ID' });
  }
  if (!canAccessUserTracks(req, id)) {
    return res.status(403).json({ message: 'Forbidden' });
  }

  const stringDate = formatTrackDate(req.params.date);
  if (!stringDate) {
    return res.status(400).json({ message: 'Invalid date format' });
  }

  try {
    const data = await trackModel
      .find({ userId: id, date: stringDate })
      .populate('userId', '-password')
      .populate('foodId');
    return res.status(200).json(data);
  } catch (err) {
    console.error('TrackOnDate error:', err);
    return res.status(500).json({ message: 'Server Failed to Load' });
  }
};

const AddToTrack = async (req, res) => {
  try {
    const { userId, foodId, date, quantity } = req.body || {};
    const targetUserId = userId || req.user.id;

    if (!mongoose.Types.ObjectId.isValid(targetUserId)) {
      return res.status(400).json({ message: 'Invalid user ID' });
    }
    if (!canAccessUserTracks(req, targetUserId)) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    if (!foodId || !mongoose.Types.ObjectId.isValid(foodId)) {
      return res.status(400).json({ message: 'Valid foodId is required' });
    }
    if (!quantity || Number(quantity) <= 0 || !Number.isFinite(Number(quantity))) {
      return res.status(400).json({ message: 'Quantity must be a positive number' });
    }

    const formattedDate = formatTrackDate(date);
    if (!formattedDate) {
      return res.status(400).json({ message: 'Invalid date format' });
    }

    const data = await trackModel.create({
      userId: targetUserId,
      foodId,
      date: formattedDate,
      quantity: String(quantity).trim(),
    });

    return res.status(201).json({
      message: 'Food Item added to your track',
      track: data,
    });
  } catch (err) {
    console.error('AddToTrack error:', err);
    return res.status(500).json({ message: 'Server failed to load' });
  }
};

const DeleteTrack = async (req, res) => {
  const { trackId } = req.params;
  if (!mongoose.Types.ObjectId.isValid(trackId)) {
    return res.status(400).json({ message: 'Invalid track ID' });
  }

  try {
    const track = await trackModel.findById(trackId);
    if (!track) {
      return res.status(404).json({ message: 'Tracked food entry not found' });
    }
    if (!canAccessUserTracks(req, track.userId)) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    await track.deleteOne();
    return res.status(200).json({ message: 'Food entry removed from your track' });
  } catch (err) {
    console.error('DeleteTrack error:', err);
    return res.status(500).json({ message: 'Server failed to delete track entry' });
  }
};

module.exports = { MyTrack, TrackOnDate, AddToTrack, DeleteTrack };