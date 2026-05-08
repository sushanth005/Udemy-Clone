import exp from "express";
import multer from "multer";
import cloudinary from "../config/cloudinary.js";
import { courseModel } from "../models/CourseModel.js";
import { verifyToken } from "../Middlewares/verifyToken.js";
import { userModel } from "../models/UserModel.js";
import { config } from "dotenv";
config();

const courseApp = exp.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

courseApp.post(
  "/create",
  verifyToken("MENTOR"),
  upload.fields([
    { name: "thumbnail", maxCount: 1 },
    { name: "lessons", maxCount: 10 }
  ]),
  async (req, res) => {
    try {
      let thumbnailUrl = "";
      if (req.files.thumbnail) {
        const result = await new Promise((resolve, reject) => {
          const stream = cloudinary.uploader.upload_stream(
            { folder: "courses/thumbnails" },
            (error, result) => (error ? reject(error) : resolve(result))
          );
          stream.end(req.files.thumbnail[0].buffer);
        });
        thumbnailUrl = result.secure_url;
      }

      const lessons = [];
      if (req.files.lessons) {
        for (let i = 0; i < req.files.lessons.length; i++) {
          const file = req.files.lessons[i];
          const result = await new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
              { folder: "courses/lessons" },
              (error, result) => (error ? reject(error) : resolve(result))
            );
            stream.end(file.buffer);
          });
          lessons.push({
            title: req.body[`lessons[${i}][title]`],
            contentUrl: result.secure_url,
            order: i + 1
          });
        }
      }

      const course = new courseModel({
        title: req.body.title,
        description: req.body.description,
        price: req.body.price,
        category: req.body.category,
        instructor: req.user.id,
        thumbnailUrl,
        lessons
      });

      await course.save();
      res.status(201).json(course);
    } catch (err) {
      console.error("Upload error:", err);
      res.status(500).json({ error: err.message });
    }
  }
);

courseApp.get("/latest", async (req, res) => {
  try {
    const courses = await courseModel
      .find()
      .sort({ createdAt: -1 })
      .limit(10);
    res.json(courses);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch latest courses" });
  }
});

courseApp.get("/category/:category", async (req, res) => {
  try {
    const { category } = req.params;
    const courses = await courseModel.find({
      category: { $regex: category, $options: "i" }
    }).populate("instructor", "firstName lastName"); 

    res.json(courses);
  } catch (err) {
    console.error("Error in /category route:", err);
    res.status(500).json({ error: err.message });
  }
});


courseApp.get("/search", async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) return res.json([]);

    const courses = await courseModel.find({
      $or: [
        { title: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
        { category: { $regex: q, $options: "i" } }
      ]
    }).limit(20);

    res.json(courses);
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).json({ error: "Failed to search courses" });
  }
});

courseApp.get("/cart", verifyToken(), async (req, res) => {
  const user = await userModel.findById(req.user.id)
    .populate("cart", "title price thumbnailUrl description");
  res.json(user.cart);
});

courseApp.post("/cart/add", verifyToken(), async (req, res) => {
  const { courseId } = req.body;
  await userModel.updateOne(
    { _id: req.user.id },
    { $addToSet: { cart: courseId } } 
  );
  res.json({ success: true });
});

courseApp.post("/cart/remove", verifyToken(), async (req, res) => {
  const { courseId } = req.body;
  await userModel.updateOne(
    { _id: req.user.id },
    { $pull: { cart: courseId } }
  );
  res.json({ success: true });
});

courseApp.get("/:id", async (req, res) => {
  const course = await courseModel.findById(req.params.id);
  res.json(course);
});

export default courseApp;
