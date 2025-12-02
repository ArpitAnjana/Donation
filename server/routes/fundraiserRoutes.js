import express from "express";
import {
  createFundraiser,
  donateToFundraiser,
  getFundraisers,
} from "../controllers/fundraiserController.js";

const router = express.Router();

router.route("/").get(getFundraisers).post(createFundraiser);
router.route("/:id/donate").patch(donateToFundraiser);

export default router;

