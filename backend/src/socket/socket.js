import { Server } from "socket.io";
import Task from "../models/task.model.js";

export const initSocket = (server) => {
  const io = new Server(server, {
    cors: { origin: "*" }
  });

  let users = {};

  io.on("connection", (socket) => {
    console.log("User connected");

    socket.on("sendLocation", (data) => {
      users[socket.id] = data;
      io.emit("allUsers", users);
    });

    socket.on("disconnect", () => {
      delete users[socket.id];
    });
  });

  
  setInterval(async () => {
    const tasks = await Task.find();

    tasks.forEach(task => {
      const timeLeft = new Date(task.deadline) - new Date();

      if (timeLeft < 60000 && timeLeft > 0) {
        io.emit("deadlineAlert", {
          msg: "Task deadline is near!",
          task
        });
      }
    });
  }, 10000);
};