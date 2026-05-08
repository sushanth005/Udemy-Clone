
import exp from "express";
import { config } from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { connect } from "mongoose";
import cookieParser from "cookie-parser";
import cors from "cors"

import authAPI from "./APIs/authAPI.js";
import courseApp from "./APIs/courseAPI.js";
import dashboardAPI from "./APIs/dashboardAPI.js";
import mentorshipAPI from "./APIs/mentorshipAPI.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
config({ path: join(__dirname, ".env") });
const app = exp();
app.use(cors({ origin: true, credentials: true }));
app.use(exp.json());
app.use(cookieParser());

app.use("/api/dashboard", dashboardAPI);
app.use("/api/auth", authAPI);
app.use("/api/courses", courseApp);
app.use("/api/mentorship", mentorshipAPI);

const connectDB = async () => {
  try {
    await connect(process.env.DB_URL);
    console.log(" DB Connected");

    const port = process.env.PORT || 5000;
    app.listen(port, () => console.log(` Server listening on ${port}`));
  } catch (err) {
    console.log(" Error in DB Connect", err);
  }
};

connectDB();
