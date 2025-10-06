"use client"
import React from 'react';
import {
  FaJava,
  FaCode,
  FaPython,
  FaReact,
  FaPhp,
  FaCloudDownloadAlt,
  FaServer,
  FaDatabase,
  FaMobileAlt,
  FaAws,
} from 'react-icons/fa';
import { courses ,courseDetails} from '../data';
import Link from 'next/link';
const CourseList = () => {
    
  return (

   <div>
     <h1 className="text-center text-light my-2">Welcome to Courses Zone</h1>
     
     <div className="container my-3 d-flex flex-column justify-content-center align-items-center">
      <div className="row w-100 justify-content-center">
       { courses  && courses.map((course)  => 
  <div className="col-md-4 mb-4" key={course.id}>
    <div className="card p-4 text-center"
    style={{backgroundColor:'#2F2F3F',borderRadiud:'12px',maxWidth:'300px', width:'100% ',
        border:'1px solid rgba(255,255,255,0.1) ',transition:'all 0.3s ease',boxShadow:'opx 4px 8px rgba(0,0,0,0.2',cursor:'pointer'
    }} onMouseEnter={(e)=>(e.currentTarget.style.transform="translateY(-5px)")}
    onMouseLeave={(e)=>(e.currentTarget.style.transform="translateY(0)")}>
     
     
      <div className="display-4  mb-3 ml-9 text-light">{course.icon}</div>
      <h5 className='card-title text-light'>{course.title}</h5>
     <Link className='btn btn-outline-warning mt-4' href={`/projects/poject_1_course_zone/${course.id}`}>
  Explore Course
</Link>
 </div>
  </div>
)}

      </div>
    </div>
   </div>
  );
};

export default CourseList;
