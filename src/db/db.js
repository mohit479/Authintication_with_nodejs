

const mongoose = require('mongoose');

async function connectDb() {
    try{
        await mongoose.connect(process.env.MONGO_URI
);

        console.log("Database connected sucessfully");
    }
    catch(e){
        console.log(e);
    }
}

module.exports =connectDb;