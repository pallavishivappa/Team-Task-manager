import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema({
  title: String,
  projectId: String,
  assignedTo: String,
  status: {
    type: String,
    default: "Pending"
  },
  dueDate: Date,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Task", TaskSchema);