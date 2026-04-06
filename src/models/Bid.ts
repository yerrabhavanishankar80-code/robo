import mongoose, { Schema, model, models } from 'mongoose';

const BidSchema = new Schema({
  jobId: {
    type: String, // String to handle both MongoDB ObjectIDs or temporary client IDs seamlessly during migration
    required: true,
  },
  jobTitle: {
    type: String,
    required: true,
  },
  jobBudget: {
    type: String,
    required: true,
  },
  amount: {
    type: String,
    required: true,
  },
  proposal: {
    type: String,
    required: true,
  },
  date: {
    type: String,
    required: true,
  },
}, { timestamps: true });

const Bid = models.Bid || model('Bid', BidSchema);

export default Bid;
