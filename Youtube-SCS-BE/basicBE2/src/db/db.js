const mongoose = require("mongoose");


async function connectDb() {
 await mongoose.connect("mongodb+srv://metarun_97:2PoRuL7iic7yrreS@cluster0.i2hhitg.mongodb.net/basicBE2")

 console.log("Connected to MongoDB!");
}

module.exports = connectDb;
