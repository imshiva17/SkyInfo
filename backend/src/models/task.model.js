import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  userId: String,
  panelId: String,
  deadline: Date
});

export default mongoose.model("Task", taskSchema);