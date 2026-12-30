import mongoose from "mongoose";
import RefreshSession from "../models/RefreshSession.js";
import User from "../models/User.js";

export async function connectDatabase(uri) {
  await mongoose.connect(uri);
  await Promise.all([User.init(), RefreshSession.init()]);
}
