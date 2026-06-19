

export let createShortCourse = async(req,res)=>{
    const {course_title,course_description } = req.body;
    if(!course_title || !course_description){
        return res.status(400).json({msg:"All fields required"});
    }
    const shortCourse = await shortCourse.create({course_title,course_description});
    res.status(201).json({msg:"Short course created successfully",shortCourse});
}

export const addLectures = async(req,res)=>{
    const {course_id,lecture_title,lecture_video,lecture_duration} = req.body;
    if(!course_id || !lecture_title ||!lecture_video ||!lecture_duration){
        return res.status(400).json({msg:"All fields required"});
    }

    const shortCourse = await shortCourse.findById(course_id);
if (!shortCourse) {
    return res.status(404).json({ msg: "Short course not found" });
}

    shortCourse.lectures.push({lecture_title,lecture_video,lecture_duration});
    await shortCourse.save();
    res.status(201).json({msg:"Short course created successfully",shortCourse});
}

 export   let getAllShortCourse = async(req,res)=>{
    const shortCourse = await shortCourse.find();
    res.status(200).json({shortCourse});
}

export let getShortCourseById = async(req,res)=>{
    const shortCourse = await shortCourse.findById(req.params.id);
    res.status(200).json({shortCourse});
}

 export let updateShortCourse = async(req,res)=>{
    const shortCourse = await shortCourse.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.status(200).json({msg:"Short course updated successfully",shortCourse});
}

export let deleteShortCourse = async(req,res)=>{
    const shortCourse = await shortCourse.findByIdAndDelete(req.params.id);
    res.status(200).json({msg:"Short course deleted successfully"});
}