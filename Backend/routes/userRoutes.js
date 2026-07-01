import express from "express";
import{registerUser,loginUser,logoutUser,getUsers,getUserProfile,updateUserProfile,deleteUser}from "../controllers/userController.js";
import{protect}from "../middleware/authMiddleware.js";

const router=express.Router();

router.post("/register",registerUser);
router.post("/login",loginUser);
router.post("/logout",logoutUser);

router.get("/",protect,getUsers);

router.get("/profile",protect,getUserProfile);

router.put("/profile",protect,updateUserProfile);

router.delete("/:id",protect,deleteUser);

export default router;
