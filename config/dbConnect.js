import mongoose from "mongoose";

async function dbConnect() {
  await mongoose
    .connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    })
    .then(() => {
      console.log("Connected to DB");
    })
    .catch((err) => {
      console.log(err);

      console.log("Not-Connected to DB");
    });
}

export default dbConnect;
