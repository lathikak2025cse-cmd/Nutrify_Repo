const jwt=require('jsonwebtoken');

const middleware = (req,res,next)=>{
    let auth=req.headers.authorization;
    // console.log(auth);
    if(!auth){
        res.status(401).send({"message":"Unauthorized User"});
    }
    else{
        let token=auth.split(" ")[1];
        if(!token){
            res.status(401).send({"message":"Unauthorized user"})
        }
        else{
            jwt.verify(token,process.env.secret_Key,(err,success)=>{
            if(success)
            {
             req.user = success;
             console.log(success)
               next()
            }
                else{
                    res.status(401).send({"message":"Invalid token"})
                }
            })
        }
    }
}


const AdminMiddleware = (req, res,next)=>{
    if(req.user.role != "admin"){
        res.status(401).send("Only Admins are Allowed")
    }
    else{
        next()
    }
}


module.exports= {middleware,AdminMiddleware};