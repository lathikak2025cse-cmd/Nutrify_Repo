const trackModel = require('../models/trackSchema');


const  MyTrack =async(req,res)=>{
    // res.send("Getting your food tracks");
    let id=req.params.id;
    try{
        let data=await trackModel.findOne({userId:id})
        res.status(200).send(data)
    }
    catch(err){
        res.status(500).send({"message":"Server failed to load"})
        console.log(err);
    }
}

const TrackOnDate =  async(req,res)=>{
    let id = req.params.id;
    let userDate = new Date(req.params.date);
    let stringDate=userDate.getDate()+"/"+(userDate.getMonth()+1)+"/"+userDate.getFullYear()
    
    try{
        let data =await trackModel.find({userId:id,date:stringDate}).populate('userId').populate('foodId')
        res.status(200).send(data)
    }
    catch(err){
        res.status(500).send({"message":"Server Failed to Load"})
        console.log(err)
    }
}

const AddToTrack = async (req,res)=>{
    let userData=req.body;
    try{
        let data=await trackModel.create(userData);
        res.status(201).send({"message":"Food Item added to your track"})
    }
    catch(err){
        res.status(500).send({"message":"Server failed to load"})
        console.log(err);
    }
}

module.exports ={MyTrack, TrackOnDate, AddToTrack}