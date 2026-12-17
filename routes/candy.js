const express = require("express");
const Candy = require("../models/candy");

const router = express.Router();

// Add a candy
router.post("/", async (req, res) => {
  try {
    const { name, description, price, quantity } = req.body;
    const candy = await Candy.create({
      name,
      description,
      price,
      quantity,
    });
    res.status(201).json(candy);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get all candies
router.get("/", async (req, res) => {
  try {
    const candies = await Candy.findAll();
    res.json(candies);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Buy candy and update quantity
router.put("/:id", async (req, res) => {
  try {
    const candy = await Candy.findByPk(req.params.id);

    if (!candy) {
      return res.status(404).json({
        error: "Candy not found",
      });
    }

    const amount = Number(req.body.amount);

    if (![1, 2, 3].includes(amount)) {
      return res.status(400).json({
        error: "Invalid purchase quantity",
      });
    }

    if (candy.quantity < amount) {
      return res.status(400).json({
        error: "Insufficient stock",
      });
    }

    candy.quantity -= amount;
    await candy.save();

    res.json(candy);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete candy
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Candy.destroy({
      where: { id: req.params.id },
    });

    if (!deleted) {
      return res.status(404).json({
        error: "Candy not found",
      });
    }

    res.json({ message: "Candy deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
