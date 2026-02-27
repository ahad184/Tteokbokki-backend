require("dotenv").config();

const connectDB = require("./src/config/db");
const app = require("./src/app");

// Clerk Imports — unified on @clerk/express
const { requireAuth, clerkClient } = require("@clerk/express");

// User Model
const User = require("./src/models/user");

const PORT = process.env.PORT || 3000;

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

    // Clerk se user data lena
    const clerkUser = await clerkClient.users.getUser(clerkId);

    const email = clerkUser.emailAddresses[0].emailAddress;
    const name = clerkUser.firstName || "";
    const image = clerkUser.imageUrl || "";

    // Check if already exists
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
