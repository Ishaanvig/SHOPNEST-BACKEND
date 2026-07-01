const Product = require('../model/Product')
const cloudinary = require('../config/cloudinary');

// get all product
const getProducts = async (req , res)=>{
    try {
        const products = await Product.find({});
      res.json(products)
    }catch (error){
        res.status (500).json({message:'server error'});
    }
}
// get all product by id
const getProductById = async( req,res)=>{
    try {
        const product = await Product.findById(req.params.id);
        if(product) {
            res.json(product)
        }else {
            res.status(404).json({message :"product not found"})
        }
    } catch (error) {
        res.status(500).json({message : 'server error'})
    }
} 
// create product 

const createProduct = async(req,res)=>{
    try{
const {name,description , price , category ,stock} =req.body;
let imageUrl = '';
if(req.file){
    const result = await cloudinary.uploader.upload(req.file.path);
    console.log(result)
    imageUrl = result.secure_url;
}
const product = new Product({
    name,description , price , category ,stock,imageUrl

});
const saveProduct = await product.save()
res.status(201).json(saveProduct)
} catch (error) {
    res.status (500).json({message:'server error'})
}
}
// update product 
const updateProduct = async (req,res)=>{
    try {
        const {name,description , price , category ,stock} = req.body;
        const product = await Product.findById(req.params.id);
        if(product){
            product .name= name || product .name ;
            product.description = description || product.description;
            product.price = price || product.price ;
            product.category = category || product.category;
            product.stock = stock || product.stock;
            if(req.file) {
                const result = await cloudinary.uploader.upload(req.file.path);
        
                product.imageUrl= result.secure_url;
            }
            const updateProduct=await product.save();
            res.json(updateProduct)
        } else{
            res.status (404).json({message:'product not found'})
        }
    } catch (error){
res.json(500).json({mesage:'server error..'})
    }
}
// delete product
const deleteProduct = async(req,res)=>{
    try {
        const product= await Product.findById(req.params.id)
        if(product){
            await product.deleteOne();
            res.json({message:'product remove '}) 
        }else {
            res.status(404).json({message:'product not found'})
        }
    }catch(error){
        res.status(500).json({mesage:'server error..'})
    }
}
module.exports={ getProductById,getProducts,deleteProduct,updateProduct,createProduct}






const asyncHandler=require("express-async-handler");
const Product=require("../model/Product");
const cloudinary=require("../config/cloudinary");

// GET PRODUCTS
const getProducts=asyncHandler(async(req,res)=>{
const products=await Product.find();
res.status(200).json(products);
});

// GET PRODUCT BY ID
const getProductById=asyncHandler(async(req,res)=>{
const product=await Product.findById(req.params.id);

if(!product){
res.status(404);
throw new Error("Product not found");
}

res.status(200).json(product);
});

// CREATE PRODUCT
const createProduct=asyncHandler(async(req,res)=>{
const{name,description,price,category,stock}=req.body;

let imageUrl="";

if(req.file){
const result=await cloudinary.uploader.upload(req.file.path);
imageUrl=result.secure_url;
}

const product=await Product.create({
name,
description,
price,
category,
stock,
imageUrl
});

res.status(201).json(product);
});

// UPDATE PRODUCT
const updateProduct=asyncHandler(async(req,res)=>{
const product=await Product.findById(req.params.id);

if(!product){
res.status(404);
throw new Error("Product not found");
}

product.name=req.body.name||product.name;
product.description=req.body.description||product.description;
product.price=req.body.price||product.price;
product.category=req.body.category||product.category;
product.stock=req.body.stock||product.stock;

if(req.file){
const result=await cloudinary.uploader.upload(req.file.path);
product.imageUrl=result.secure_url;
}

const updatedProduct=await product.save();

res.status(200).json(updatedProduct);
});

// DELETE PRODUCT
const deleteProduct=asyncHandler(async(req,res)=>{
const product=await Product.findById(req.params.id);

if(!product){
res.status(404);
throw new Error("Product not found");
}

await product.deleteOne();

res.status(200).json({
message:"Product removed"});
});

module.exports={getProducts,getProductById,createProduct,updateProduct,deleteProduct};
