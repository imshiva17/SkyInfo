import mongoose from "mongoose";

const panelSchema = new mongoose.Schema({
  name: String,
  lat: Number,
  lng: Number,
  status: String
});

export default mongoose.model("Panel", panelSchema);