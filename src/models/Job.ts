import mongoose, { Schema, model, models } from 'mongoose';

const JobSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  budget: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  posted: {
    type: String,
    default: "Just now",
  },
}, { timestamps: true });

const Job = models.Job || model('Job', JobSchema);

export default Job;
