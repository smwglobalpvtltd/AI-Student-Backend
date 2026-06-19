import mongoose from "mongoose";

const shortCourseSchema = new mongoose.Schema({
    
    course_title: {
        type: String,
        required: true,
    },
   course_description:{
    type:String,
    required:true,
   },
   lecture_title:{
    type:String,
    required:true,
   },
   lecture_video:{
    type:String,
    required:true,
   },
   lecture_duration:{
    type:String,
    required:true,
   }


  
  

},{timestamps:true});
export default mongoose.model("shortCourse", shortCourseSchema);

