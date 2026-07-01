
const express=require("express");
const{createOrder,myOrder,getOrder,getOrderById,updateOrderStatus}=require("../controller/orderController");
const{protect}=require("../middleware/authMiddleware");
const{admin}=require("../middleware/adminMiddleware");

const router=express.Router();


// Create order
router.post( "/", protect, createOrder);

// Get all orders (Admin)
router.get( "/", protect, admin,getOrder);

// Get logged in user orders
router.get("/myOrder",protect,myOrder);

// Get order by id
router.get("/:id",protect,getOrderById);

// Update order status
router.put("/:id/status",protect,admin,updateOrderStatus);
module.exports=router;



