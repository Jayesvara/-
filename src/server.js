import express from "express";
import notesRoutes from "./routes/notesRoute.js";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import cors from "cors"

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5001;

// middleware
app.use(cors(
  {origin:"http://localhost:5173",

  }
))
app.use(express.json());
app.use(rateLimiter);


// routes
app.use("/api/notes", notesRoutes);

// connect to DB and then start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server started on PORT:", PORT);
  });
}).catch((err) => {
  console.error("Failed to connect to DB:", err);
});
