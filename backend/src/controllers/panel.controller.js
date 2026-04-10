import Panel from "../models/panel.model.js";

export const addPanel = async (req, res) => {
  const panel = await Panel.create(req.body);
  res.json(panel);
};

export const getPanels = async (req, res) => {
  const panels = await Panel.find();
  res.json(panels);
};