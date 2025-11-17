import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import http from "http";
import { Server } from "socket.io";

import pollRoutes from "./routes/pollRoutes.js";
import Poll from "./models/Poll.js";

const app = express();
app.use(cors());
app.use(express.json());

// API Routes
app.use("/poll", pollRoutes);

// DB connection
mongoose
  .connect("mongodb+srv://biharsuper21a_db_user:Pollonline@cluster0.vvrr9iz.mongodb.net/?appName=Cluster0")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// Create HTTP server
const server = http.createServer(app);

// Socket.io setup
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

io.on("connection", socket => {
  console.log("New client connected:", socket.id);

  // Incoming vote
  socket.on("vote", async ({ pollId, optionIndex }) => {
    const poll = await Poll.findById(pollId);

    if (!poll) return;

    poll.options[optionIndex].votes++;
    await poll.save();

    io.emit("updateVotes", poll); // LIVE broadcast to all clients
  });

  socket.on("disconnect", () => {
    console.log("Client disconnected:", socket.id);
  });
});

// Start server

server.listen(5000, () => {
  console.log("Server running on port 5000");
});
