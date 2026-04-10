import http from "http";
import app from "./src/app.js";
import { initSocket } from "./src/socket/socket.js";

const server = http.createServer(app);

initSocket(server);

server.listen(process.env.PORT, () => {
  console.log("Server running");
});