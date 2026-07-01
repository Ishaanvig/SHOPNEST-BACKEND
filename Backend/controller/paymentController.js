const Razorpay=require("razorpay");
const crypto=require("crypto");
const asyncHandler=require("express-async-handler");
const Payment=require("../model/Payment");
require("dotenv").config();

// create order payment
const createOrder=asyncHandler(async(req,res)=>{
const instance=new Razorpay({
    key_id:process.env.RAZORPAY_KEY_ID,
    key_secret:process.env.RAZORPAY_KEY_SECRET});
const order=await instance.orders.create({
    amount:req.body.amount*100,
    currency:"INR",receipt:crypto.randomBytes(10).toString("hex")});
res.status(200).json({success:true,order});
});

const verifyPayment=asyncHandler(async(req,res)=>{
const{razorpay_order_id,razorpay_payment_id,razorpay_signature}=req.body;
const generatedSignature=crypto.createHmac("sha256",process.env.RAZORPAY_KEY_SECRET)
.update(razorpay_order_id+"|"+razorpay_payment_id).digest("hex");

if(generatedSignature!==razorpay_signature){
res.status(400);
throw new Error("Payment verification failed");
}
await Payment.create({
user:req.user._id,
orderId:razorpay_order_id,
paymentId:razorpay_payment_id,
amount:req.body.amount
});
res.status(200).json({success:true,message:"Payment verified"});
});

module.exports={createOrder,verifyPayment};
