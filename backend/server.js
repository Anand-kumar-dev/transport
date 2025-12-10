import app from "./app.js";
import { Server } from "socket.io";
import {createServer} from "node:http"
import { dbconnect } from "./src/config/db.config.js";


const PORT = process.env.PORT || 5000;

const server = createServer(app);
const io = new Server(server,{
  cors: {origin: "*"}});

dbconnect()

io.on("connection", (socket) => {
  console.log("connected with"+socket.id)
});


server.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});