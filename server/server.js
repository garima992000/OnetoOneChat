import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import express from "express";
import http from "http";
import "./Config/db.js";
import AuthRoutes from "./Routes/AuthRoutes.js";
import messageRoutes from './Routes/MessageRoutes.js'
import { initSocket } from "./socket/index.js";
const app = express();
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/chat", AuthRoutes);
app.use('/messages',messageRoutes)
const PORT = process.env.PORT;
const server = http.createServer(app);
initSocket(server);
server.listen(PORT, () => {
  console.log(`Server Connected to port :${PORT}`);
});
