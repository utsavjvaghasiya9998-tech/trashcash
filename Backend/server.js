require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const mongoose = require("mongoose");
const rateLimit = require("express-rate-limit");
const bodyParser = require("body-parser");
const deliveryBoyAuth = require("./routes/deliveryBoyAuth.js");
const authRoutes = require("./routes/auth");
const ordersRoutes = require("./routes/orders");
const trashItemRoutes = require("./routes/trashitem");
const payoutRoutes = require("./routes/Payout");

const app = express();
const PORT = process.env.PORT || 4000;

/* -----------------------------------
   CORS
----------------------------------- */
app.use(
   cors({
      origin: ["http://localhost:3000", "http://localhost:3001", "http://localhost:5173"],// frontend
      methods: ["GET", "POST", "PATCH", "PUT", "DELETE"],
      credentials: true,
   })
);

/* ------------------------------
   Security
------------------------------ */
app.use(helmet());

/* ------------------------------
   Body Parser
------------------------------ */
app.use(bodyParser.json({ limit: "5mb" }));
app.use(bodyParser.urlencoded({ extended: true }));

/* ------------------------------
   Rate Limiter
------------------------------ */
const apiLimiter = rateLimit({
   windowMs: 60 * 1000,
   max: 200,
   message: "Too many requests, please try again later.",
});

app.use("/api", apiLimiter);

/* ------------------------------
   MongoDB Connect
------------------------------ */
mongoose
   .connect(process.env.MONGO_URI)
   .then(() => console.log("MongoDB connected"))
   .catch((err) => {
      console.error("MongoDB connection error:", err);
      process.exit(1);
   });

/* ------------------------------
   Routes
------------------------------ */
app.use("/api/auth", authRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/trashitem", trashItemRoutes);
app.use("/api/payout", payoutRoutes); // FIXED — added /api/
app.use("/api/deliveryboy", deliveryBoyAuth);


/* ------------------------------
   Health Check
------------------------------ */
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

/* ------------------------------
   Start Server
------------------------------ */
app.listen(PORT, () => console.log(`Server running on PORT ${PORT}`));
