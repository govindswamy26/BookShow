const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const app = express();

// .env
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });

// db connection
require("./src/db");

const allowedOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim());

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    console.log(
      `CORS Error: Origin ${origin} not allowed. Allowed origins:`,
      allowedOrigins
    );
    callback(new Error("Not allowed by CORS"));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization", "Cookie"],
};

app.use(cors(corsOptions));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());

// Local modules
const { logMiddleware } = require("./src/middlewares");
const userRouter = require("./src/routes/user.route");
const movieRouter = require("./src/routes/movies.route");
const bookingRouter = require("./src/routes/bookings.route");
const authRouter = require("./src/routes/auth.route");
const paymentRouter = require("./src/routes/payment.route");
const wishlistRouter = require("./src/routes/wishlist.route");

// Middlewares
app.use(logMiddleware);

app.get("/", (req, res) => {
  res.status(200).send("Server is Running");
});

// Routes
app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/users", wishlistRouter);
app.use("/api/movies", movieRouter);
app.use("/api/bookings", bookingRouter);
app.use("/api/payment", paymentRouter);

app.listen(process.env.PORT || 3000, () => {
  console.log(`Server is running on port ${process.env.PORT || 3000}`);
});
