const foodModel = require('../models/foodSchema');


const Foods =async(req,res)=>{
    // res.send("Food")
    try{
        let data=await foodModel.find()
        res.send(data)
    }
    catch(err){
        console.log(err);
    }
}


const Search = async(req,res)=>{
    // res.send("Loading a single prod test")
    let userFood=req.params.name;
    try{
        let data= await foodModel.find({name:{$regex:userFood,$options:'i'}}) //options-->to ignore case sensitivity
        // res.status(200).send(data);
        if(!data){
            res.send(404).send({"message":"Food item not found"})
        }
        else{
            res.status(200).send(data);
        }
    }
    catch(err){
        res.status(500).send({"message":"Server failed to load"})
        console.log(err);
    }
}

let AddNewFood =async(req,res)=>{
    let foodData=req.body;
    try{
        let data=await foodModel.create(foodData)
        res.status(201).send({"message":"Food Item Added Successfully"})
    }
    catch(err){
        res.status(500).send({"message":"Server Failed to Load"})
        console.log(err)
    }
}

module.exports ={Foods,Search,AddNewFood};
