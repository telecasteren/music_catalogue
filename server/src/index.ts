import express from "express";
import cors from "cors";
import "dotenv/config";
import authRoutes from "./routes/auth.js";
import albumRoutes from "./routes/albums.js";
import wishlistRoutes from "./routes/wishlist.js";
import { errorHandler } from "./lib/errors.js";

const app = express();
const PORT = Number(process.env.PORT) || 4000;

app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/albums", albumRoutes);
app.use("/wishlist", wishlistRoutes);
app.get("/health", (_, res) => {
  res.json({ status: "OK" });
});
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
