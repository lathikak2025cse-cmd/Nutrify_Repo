const mongoose =require('mongoose');

const connectDb =async ()=>{

    try{
    let data = await mongoose.connect(process.env.MONGO_URI);
    console.log("Connect To DataBase")
}
catch(err) {
    console.log(err, "Failed to Connect with MongoDb");
    throw err;
}
}

module.exports = connectDb;