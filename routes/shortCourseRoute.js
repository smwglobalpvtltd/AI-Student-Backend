
import express from "express";
import { createShortCourse, deleteShortCourse, getAllShortCourse, updateShortCourse } from "../controller/shortCourseController";
const router = express.Router();

// Teacher creates slot
router.post("/createShortCourse", createShortCourse);

// Student gets teacher slots
router.get("getAllShortCourse", getAllShortCourse);

router.delete("updateShortCourse/:id", updateShortCourse);

// Teacher delete slot
router.delete("deleteShortCourse/:id", deleteShortCourse);

export default router;
