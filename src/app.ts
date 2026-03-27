import express, { type Express } from "express";
import cors from "cors";
import mintRouter from "./routes/mint.route.js";
import { errorMiddleware } from "./middlewares/errorMiddleware.js";

const app: Express = express();

//-- Middlewares --//
app.use(cors());
app.use(express.json());

//-- Routes --//
app.use("/mint", mintRouter);

app.get("/", (req, res) => {
  res.send("Welcome to the server");
});

//-- Global Error Hadler --//
app.use(errorMiddleware);

export default app;
