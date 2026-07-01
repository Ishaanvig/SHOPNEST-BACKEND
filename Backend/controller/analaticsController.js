
const asyncHandler = require("express-async-handler");
const Order = require("../model/Order");
const { Product } = require("../model/Product");
const User = require("../model/User");

// GET ADMIN STATS
const getAdminStats = asyncHandler(async (req, res) => {
    const totalUsers = await User.countDocuments({
        role: "user",
    });
const totalOrders =await Order.countDocuments();

const totalProducts =await Product.countDocuments();

const orders =await Order.find();

    const revenue =
        await Order.aggregate([
            {
                $group: {
                    _id: null,
                    totalRevenue: {
                        $sum: "$totalAmount",
                    },
                },
            },
        ]);

    const totalRevenue = revenue[0]?.totalRevenue || 0;

    res.status(200).json({
        success: true,
        data: {
            totalUsers,
            totalOrders,
            totalProducts,
            totalRevenue,
        },
    });
});

module.exports = {getAdminStats};
