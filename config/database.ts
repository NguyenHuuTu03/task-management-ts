import mongoose from "mongoose";

export const connect = async (): Promise<void> => {
  try {
    const url = process.env.MONGO_URL;

    if (!url) {
      throw new Error("MONGO_URL is not defined");
    }
    await mongoose.connect(url);
    console.log("Connect Success");
  } catch (error) {
    console.log("Connect Error");
  }
};
