import app from "./app.js";
import config from "./common/config.js";
import connectDB from "./common/db.js";
import Admin from "./module/auth/admin.model.js";

const ensureAdminExists = async () => {
  const email = "admin@digitalheroes.com";
  const existingAdmin = await Admin.findOne({ email });
  if (!existingAdmin) {
    await Admin.create({
      email,
      password: "password123",
    });
    console.log("Created default admin: admin@digitalheroes.com / password123");
  }
};

const startServer = async () => {
  try {
    await connectDB();
    await ensureAdminExists();
    console.log("connected to db");
    app.listen(config.port, () => {
      console.log(`Server running on port ${config.port} in ${config.nodeEnv} mode`);
    });
  } catch (error) {
    console.log("error in starting the server", error);
  }
};

startServer();
