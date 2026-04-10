import express from "express";
import { addPanel, getPanels } from "../controllers/panel.controller.js";
import { auth } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", auth, addPanel);
router.get("/", getPanels);

export default router;