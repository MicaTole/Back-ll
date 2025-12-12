import express from "express";
import cookieParser from "cookie-parser";
import passport from "passport";
import sessionRouter from "./src/routes/sessions.router.js";
import { connectDB } from "./src/database/mongo.js";
import "./Config/passport.config.js";

const app = express();

connectDB();

app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());

app.use("/api/sessions", sessionRouter);

app.listen(8080, () => console.log("Servidor en 8080"));
