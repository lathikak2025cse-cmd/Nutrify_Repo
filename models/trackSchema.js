const mongoose = require('mongoose');

const trackSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'users',
      required: [true, 'UserId is mandatory'],
    },
    foodId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'foods',
      required: [true, 'FoodId is mandatory'],
    },
    date: {
      type: String,
      default: () => {
        const d = new Date();
        return `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
      },
    },
    quantity: {
      type: String,
      required: [true, 'Quantity is mandatory'],
    },
  },
  { timestamps: true }
);

const trackModel = mongoose.model('tracks', trackSchema);
module.exports = trackModel;