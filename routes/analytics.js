const express = require("express");
const Order = require("../models/Order");

const router = express.Router();   

// Total Revenue
router.get("/revenue", async (req, res) => {
  const result = await Order.aggregate([
    { $match: { status: "completed" } },
    { $group: { _id: null, totalRevenue: { $sum: "$amount" } } }
  ]);
  res.json(result);
});

// Top Customers with products
router.get("/top-customers", async (req, res) => {
  const result = await Order.aggregate([
    { $match: { status: "completed" } },

    {
      $group: {
        _id: "$userId",
        totalSpent: { $sum: "$amount" },
        productCount: { $sum: 1 },
        products: { $addToSet: "$product" }
      }
    },

    {
      $lookup: {
        from: "users",
        localField: "_id",
        foreignField: "_id",
        as: "user"
      }
    },

    { $unwind: "$user" },

    {
      $project: {
        _id: 0,
        name: "$user.name",
        totalSpent: 1,
        productCount: 1,
        products: 1
      }
    },

    { $sort: { totalSpent: -1 } }
  ]);

  res.json(result);
});

module.exports = router;
