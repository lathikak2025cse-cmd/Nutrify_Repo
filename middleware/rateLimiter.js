const limiter=require('express-rate-limit');

const rateLimit=limiter.rateLimit({
    windowMs:5*60*1000, //5 mins
    limit:5,
    message:"Wait for After 5 min"
})


module.exports=rateLimit;
