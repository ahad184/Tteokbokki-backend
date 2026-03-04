require("dotenv").config();

const connectDB = require("./src/config/db");
const app = require("./src/app");
app.set("trust proxy", 1);

// Clerk
const { requireAuth, clerkClient } = require("@clerk/express");

// Model
const User = require("./src/models/user");

const PORT = process.env.PORT || 3000;

// ================= PUBLIC ROUTE =================
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// ================== PROTECTED ROUTE =================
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
    if (!clerkId) return res.status(401).json({ error: "Unauthorized" });

    const clerkUser = await clerkClient.users.getUser(clerkId);
    if (!clerkUser)
      return res.status(404).json({ error: "Clerk user not found" });

    const email = clerkUser.emailAddresses?.[0]?.emailAddress;
    if (!email) {
      return res.status(400).json({ error: "User has no email address" });
    }

    const name = clerkUser.fullName || clerkUser.firstName || "User";
    const image = clerkUser.imageUrl || "";

    let user = await User.findOne({ clerkId });

    if (!user) {
      user = await User.create({
        clerkId,
        email,
        name,
        image,
      });
    } else {
      // Update existing user details if they changed
      user.email = email;
      user.name = name;
      user.image = image;
      await user.save();
    }

    res.json({
      message: "User synced successfully ✅",
      user,
    });
  } catch (error) {
    console.error("Sync user error:", error);
    res.status(500).json({ error: error.message || "Sync failed" });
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
