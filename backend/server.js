const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "http://localhost:5173", methods: ["GET", "POST"], credentials: true },
});

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use(express.json());

const authRoutes = require("./routes/auth.routes");
const messageRoutes = require("./routes/message.routes");
const groupRoutes = require("./routes/group.routes");
const userRoutes = require("./routes/user.routes");

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/groups", groupRoutes);
app.use("/api/users", userRoutes);

const onlineUsers = new Map();

io.on("connection", (socket) => {
  console.log("🔌 User connected:", socket.id);

  socket.on("user:online", (userId) => {
    console.log("✅ user:online received for:", userId);
    onlineUsers.set(userId, socket.id);
    console.log("Current online users:", Array.from(onlineUsers.keys()));
    io.emit("users:online", Array.from(onlineUsers.keys()));
  });

  socket.on("room:join", (userId) => socket.join(userId));
  socket.on("group:join", (groupId) => socket.join(groupId));

  socket.on("message:send", (data) => {
    io.to(data.receiverId).emit("message:receive", data);
  });

  socket.on("group:message:send", (data) => {
    io.to(data.groupId).emit("group:message:receive", data);
  });

  socket.on("typing:start", (data) => {
    socket.to(data.receiverId).emit("typing:start", data);
  });

  socket.on("typing:stop", (data) => {
    socket.to(data.receiverId).emit("typing:stop", data);
  });

  socket.on("message:seen", (data) => {
    io.to(data.senderId).emit("message:seen", data);
  });

  socket.on("disconnect", () => {
    let disconnectedUserId = null;
    onlineUsers.forEach((value, key) => {
      if (value === socket.id) disconnectedUserId = key;
    });
    console.log("❌ Disconnect triggered for socket:", socket.id, "userId:", disconnectedUserId);

    setTimeout(() => {
      const currentSocketId = onlineUsers.get(disconnectedUserId);
      console.log("⏰ Checking after 3s — current:", currentSocketId, "vs disconnected:", socket.id);
      if (currentSocketId === socket.id) {
        onlineUsers.delete(disconnectedUserId);
        io.emit("users:online", Array.from(onlineUsers.keys()));
        console.log("🔴 Marked offline:", disconnectedUserId);
      } else {
        console.log("🟢 User reconnected, staying online");
      }
    }, 3000);
  });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    server.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch((err) => console.log(err));