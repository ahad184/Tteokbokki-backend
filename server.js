require("dotenv").config();

const connectDB = require("./src/config/db");
const app = require("./src/app");
app.set("trust proxy", 1);

const cors = require("cors");

// Clerk
const { requireAuth, clerkClient } = require("@clerk/express");

// Model
const User = require("./src/models/user");

const PORT = process.env.PORT || 3000;

// ================= CORS CONFIG =================
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  process.env.FRONTEND_URL, // e.g., https://tteokbokki-app.vercel.app
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests with no origin (like Postman) or allowed origins
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        console.log("Blocked CORS request from:", origin);
        callback(new Error("CORS not allowed"));
      }
    },
    credentials: true,
  }),
);

// Handle preflight requests for all routes
app.options(
  "*",
  cors({
    origin: allowedOrigins,
    credentials: true,
  }),
);

// ================= PUBLIC ROUTE =================
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// ================= PROTECTED ROUTE =================
app.get("/dashboard", requireAuth(), (req, res) => {
  res.json({
    message: "Welcome to protected route ✅",
    userId: req.auth.userId,
  });
});

// ================= USER SYNC ROUTE =================
app.post("/sync-user", requireAuth(), async (req, res) => {
  try {
    const clerkId = req.auth.userId;

    const clerkUser = await clerkClient.users.getUser(clerkId);

    const email = clerkUser.emailAddresses[0].emailAddress;
    const name = clerkUser.firstName || "";
    const image = clerkUser.imageUrl || "";

    let user = await User.findOne({ clerkId });

    if (!user) {
      user = await User.create({
        clerkId,
        email,
        name,
        image,
      });
    }

    res.json({
      message: "User synced successfully ✅",
      user,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Sync failed" });
  }
});

// ================= DB CONNECT =================
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1);
  });
