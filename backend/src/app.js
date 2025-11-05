import express from "express";
import morgan from "morgan";
import cors from "cors";

import documentRouter from "./routes/document.route.js";

const app = express();

// middlewares
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use(
  cors({
    origin: ["http://localhost:3000"],
    credentials: true,
  })
);

// routes
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server working fine!",
  });
});

app.use("/api/v1/docs", documentRouter);

export default app;
