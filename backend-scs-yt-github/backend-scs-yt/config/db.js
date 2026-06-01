import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://backend-learning-scs-yt:zqkcUOhv4nMpE0PS@cluster0.cx6bvhi.mongodb.net/notes-app",
    );
    console.log("Mongo DB is connected");
  } catch (error) {
    console.log(`Error while connecting ${error}`);
  }
};

export default connectDB;
