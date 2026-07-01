const asyncHandler=require("express-async-handler");
const Order=require("../model/Order");
const sendEmail=require("../utils/sendEmail");

// CREATE ORDER
const createOrder=asyncHandler(async(req,res)=>{
const{items,totalAmount,address,paymentId}=req.body;

if(!items||items.length===0||!totalAmount||!address){
res.status(400);
throw new Error("Invalid order data");
}

const order=await Order.create({
user:req.user._id,
items,
totalAmount,
address,
paymentId
});

const message=`Dear ${req.user.name},

Thank you for your order!

Order ID: ${order._id}
Total Amount: ${totalAmount}
Shipping Address: ${address}

We will notify you once your order is processed.`;

await sendEmail(req.user.email,"Order Created",message);

res.status(201).json({
success:true,
message:"Order created successfully",
order
});
});

// GET MY ORDERS
const myOrder=asyncHandler(async(req,res)=>{
const orders=await Order.find({user:req.user._id}).populate("items.productId","name price");

res.status(200).json({
success:true,
orders
});
});

// GET ALL ORDERS (ADMIN)
const getOrder=asyncHandler(async(req,res)=>{
const orders=await Order.find()
.populate(
"user",
"name email"
);

res.status(200).json({
success:true,
orders
});
});

// UPDATE ORDER STATUS
const updateOrderStatus=asyncHandler(async(req,res)=>{
const{status}=req.body;

const order=await Order.findById(req.params.id);

if(!order){
res.status(404);
throw new Error(
"Order not found"
);
}

order.status=status;

await order.save();

res.status(200).json({
success:true,
message:
"Order status updated",
order
});
});

module.exports={
createOrder,
myOrder,
getOrder,
updateOrderStatus
};
