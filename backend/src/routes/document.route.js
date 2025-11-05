import { Router } from "express";
import {
  getAllDocuments,
  getSummaryById,
} from "../controllers/document.controller.js";

const router = Router();

router.get("/", getAllDocuments);
router.get("/summary/:id", getSummaryById);

export default router;
