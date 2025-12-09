import app from "./app.js";
import { Server } from "socket.io";
import {createServer} from "node:http"

const PORT = process.env.PORT || 5000;

const server = createServer(app);
const io = new Server(server,{
  cors: {origin: "*"}});



io.on("connection", (socket) => {
  console.log("connected with"+socket.id)
});


server.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});