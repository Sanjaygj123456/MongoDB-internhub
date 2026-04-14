const express = require("express");
const app = express();   // ✅ MUST be first

const connectDB = require("./config/db");

// middleware
app.use(express.json());

// routes
const internRoutes = require("./routes/internRoutes");
const taskRoutes = require("./routes/taskRoutes");

app.use("/", internRoutes);
app.use("/", taskRoutes);

// server
const PORT = 3000;

const startServer = async () => {
  try {
    // connect database
    await connectDB();
    
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
};

startServer();