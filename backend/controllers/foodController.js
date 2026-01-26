import Food from "../models/foodModel.js";

export const addFood = async (req, res) => {
  try {
    const { name, description, price, category } = req.body;

    if (!name || !description || !price || !category) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    // const image = req.file ? req.file.path : null;
    const image = req.file ? `/images/${req.file.filename}` : null;


    const newFood = await Food.create({ name, description, price, category, image });

    res.status(201).json({
      success: true,
      message: "Food item added successfully",
      data: newFood,
    });
  } catch (error) {
    console.error("Error in addFood:", error.message);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const listFood = async (req, res) => {
  try {
    const foods = await Food.find();
    res.status(200).json({ success: true, data: foods });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const removeFood = async (req, res) => {
  try {
    const { id } = req.body;
    if (!id) return res.status(400).json({ success: false, message: "ID required" });

    await Food.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: "Food item removed" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
