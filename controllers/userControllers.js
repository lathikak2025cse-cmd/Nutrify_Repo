const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const userModel=require('../models/userSchema');


const Register =async(req,res)=>{
    // res.send("Post is working");
    let userCred=req.body;
    try{
        bcrypt.hash(userCred.password,10,async(err,hpass)=>{
            // res.send(hpass);
            if(hpass){
                userCred.password=hpass;
                  let data= await userModel.create(userCred)
    res.status(201).send({"message":"User Created Successfully"})
            }
        })
        // res.send(userCred.password)
  
    }
    catch(err){
        console.log(err);
    }
    // .then(()=>res.send("User Created"))
    // .catch((err)=>console.log(err))
}

const Login = async(req,res)=>{
    // res.send("Login");
    let userCred=req.body;
    try{
        let data=await userModel.findOne({email:userCred.email})
        if(!data){
            res.send({"message":"User not Found"})
        }
        else{
            // res.send(data.password)
            bcrypt.compare(userCred.password,data.password,(err,success)=>{
                if(success){
                    // res.send("User login success");
                    jwt.sign({id:data._id,role:data.role,email:data.email},process.env.secret_Key,(err,token)=>{
                        if(token){
                            res.send({"message":"User Login Success","Token":token})

                        }
                        else{
                            res.send({"message":"Token not generated"})
                        }
                    })
                }
                else{
                    res.send({"message":"Incorect password"})
                }
            })
        }
    }
    catch(err){
        console.log(err);
    }
}




module.exports = {Register,Login}