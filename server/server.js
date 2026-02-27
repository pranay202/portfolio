import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import cron from "node-cron";
import User from "./models/userModel.js";

dotenv.config({
  path: "./.env",
});

const app = express();

app.use(cors());
app.use(express.json({ limit: "500mb" }));
app.use(express.urlencoded({ extended: true, limit: "500mb" }));

import userRouter from "./routes/userRoutes.js";
import productRouter from "./routes/productRoutes.js";
import wishRouter from "./routes/wishlistRoutes.js";
import cartRouter from "./routes/cartRoutes.js";
import addressRouter from "./routes/addressRoutes.js";
import orderRouter from "./routes/orderRoutes.js";
import discountRoutes from "./routes/discountRoutes.js";
import dashRoutes from "./routes/dashboardRoutes.js";
import conversionRoutes from "./routes/conversionRoutes.js";
import contactRouter from "./routes/contactRoutes.js";

app.use("/api/v1/user", userRouter);
app.use("/api/v2/product", productRouter);
app.use("/api/v3/wishlist", wishRouter);
app.use("/api/v4/cart", cartRouter);
app.use("/api/v5/address", addressRouter);
app.use("/api/v6/order", orderRouter);
app.use("/api/v7/discount", discountRoutes);
app.use("/api/v8/dash", dashRoutes);
app.use("/api/v9/conversion", conversionRoutes);
app.use("/api/v10/contact", contactRouter);

const port = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    app.listen(port);
    console.log(`⚙️  Server is running and connected to DB at port ${port} :)`);
  })
  .catch((err) => console.log(`❌ Error: ${err}`));

// Cron job to delete unverified users after 2 minutes
// cron.schedule("*/2 * * * *", async () => {
//   try {
//     const twoMinutesAgo = new Date(Date.now() - 3 * 60 * 1000);
//     const deletedUsers = await User.deleteMany({
//       isVerified: false,
//       createdAt: { $lte: twoMinutesAgo },
//     });

//     if (deletedUsers.deletedCount > 0) {
//       console.log(`🗑️  Deleted ${deletedUsers.deletedCount} unverified users`);
//     }
//   } catch (error) {
//     console.error("❌ Cron Job Error:", error.message);
//   }
// });

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something went wrong!");
});

export default app;
