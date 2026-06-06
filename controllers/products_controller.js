 let products=require('../models/product_model')

 exports.createProduct=async (req,res)=>{
    try{
     const{title,price,image}=req.body
     await  products.create({title,price,image})
     res.json({"msg":"products saved"})
    }
    catch(error){
      res.json({"msg":error.message} )
    }
};

exports.getProduct=async (req,res)=>{
    try{
     let maxlimit=req.query.limit
     let allproduct= await products.find().limit(maxlimit)
     res.json(allproduct)
    }
    catch(error){
      res.json({"msg":error.message} )
    }
};


exports.updateProduct=async (req,res)=>{
    try{
     let productid = req.params.id
     await products.findByIdAndUpdate(productid,req.body)
      res.json({"msg":"products updated"})
    }
    catch(error){
      res.json({"msg":error.message} )
    }
};

exports.deleteProduct=async (req,res)=>{
    try{
     let productid = req.params.id
     await products.findByIdAndDelete(productid)
      res.json({"msg":"products deleted"})
    }
    catch(error){
      res.json({"msg":error.message} )
    }
};

exports.bulkinsert=async(req,res)=>{
  try{
    await products.insertMany(req.body)
    res.json({"msg":"products saved"})
  }
  catch(error){
    res.json(error.message)
  }
};
