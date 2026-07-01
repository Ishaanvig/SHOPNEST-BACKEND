const User = require("../model/User");
const bcrypt = require("bcrypt");
const sendEmail = require("../utils/sendEmail");
const asyncHandler = require("../utils/asyncHandler");
const generateToken = require("../utils/generateToken");


// Register User
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    res.status(400);
    throw new Error("All fields are required");
  }
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    res.status(400);
    throw new Error("User already exists");
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const otp = Math.floor(100000 + Math.random()* 900000).toString();

  const user =await User.create({
    name,     
    email,
    password: hashedPassword,
    otp,
    otpExpire:
        Date.now() +
        10 * 60 * 1000, // 10 minutes ke liya
});
 const message = `welcome to ShopeNest,${name}! Thank you for Registeration with us. We are exited to have you as part of our community. To complete your registration
            Your OTP for ShopNest registration is: ${otp} `;

 await sendEmail(email ,'welcome to ShopNest - OTP Verification',message);

  res.status(201).json({success: true,data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    },
  });
});


// Login User
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400) ;
    throw new Error("Email and password required");
  }

  const user = await User.findOne({ email });

  if (!user) {
    res.status(401);
    throw new Error("Invalid credentials");
  }

  const isMatch = await bcrypt.compare( password,user.password);

  if (!isMatch) {
    res.status(401);
    throw new Error("Invalid credentials");
  }

  res.status(200).json({
    success: true,
    data: {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
    },
  });
});


// Get all  Users
const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find() .select("-password");

  res.status(200).json({
    success: true,
    count: users.length,
    data: users,
  });
});

// LOGOUT user
 const logoutUser =asyncHandler(async (req, res) => {

res.status(200).json({
success: true,message:"Logout successful. Remove token on frontend.",
});
});

// GET USER PROFILE
export const getUserProfile =asyncHandler(async (req,res) => {

const user =await User.findById(req.user.id).select("-password");

if (!user) {
res.status(404);
throw new Error("User not found");
}
res.status(200).json({
success: true,
data: user,
});
});


// updatwe user
const updatedUser = await user.save();
const { _id, name, email, role } = updatedUser;

return res.status(200).json({
    success: true,
    data: { _id, name, email, role },
});


// DELETE USER
 const deleteUser=asyncHandler(async(req,res)=>{
const user=await User.findByIdAndDelete(req.params.id);

if(!user){
res.status(404);
throw new Error("User not found");
}

return res.status(200).json({
success:true,
message:"User deleted",
});
});




module.exports = {registerUser,loginUser,getUsers,};