import { Fundraiser } from "../models/fundraiserModel.js";

export const getFundraisers = async (req, res) => {
  try {
    const fundraisers = await Fundraiser.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: fundraisers });
  } catch (error) {
    console.error("Failed to fetch fundraisers", error);
    res
      .status(500)
      .json({ success: false, message: "Unable to fetch fundraisers" });
  }
};

export const createFundraiser = async (req, res) => {
  try {
    const { title, goalAmount, image } = req.body;

    if (!title || !goalAmount) {
      return res
        .status(400)
        .json({ success: false, message: "Title and goal amount are required" });
    }

    const fundraiser = await Fundraiser.create({
      title,
      goalAmount,
      image,
    });

    res.status(201).json({ success: true, data: fundraiser });
  } catch (error) {
    console.error("Failed to create fundraiser", error);
    res
      .status(500)
      .json({ success: false, message: "Unable to create fundraiser" });
  }
};

export const donateToFundraiser = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res
        .status(400)
        .json({ success: false, message: "Donation amount must be positive" });
    }

    const fundraiser = await Fundraiser.findById(id);

    if (!fundraiser) {
      return res
        .status(404)
        .json({ success: false, message: "Fundraiser not found" });
    }

    const updatedAmount = fundraiser.donatedAmount + Number(amount);
    fundraiser.donatedAmount = Math.min(updatedAmount, fundraiser.goalAmount);
    await fundraiser.save();

    res.status(200).json({ success: true, data: fundraiser });
  } catch (error) {
    console.error("Failed to update donation", error);
    res
      .status(500)
      .json({ success: false, message: "Unable to update donation" });
  }
};

