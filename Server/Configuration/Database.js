const mongoose = require("mongoose")
require("dotenv").config();


exports.connect = () => {
	mongoose.connect(process.env.MONGODB_URL, {
		useNewUrlParser: true,
		useUnifiedTopology: true
	})

		.then(() => {
			console.log("✅ MongoDB connected to:", process.env.MONGODB_URL)
		})

		.catch((error) => {
			console.log("DB Failed")
			console.log(error)
			process.exit(1);
		})
}