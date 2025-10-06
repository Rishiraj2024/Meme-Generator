"use client";
import React from "react";
import { useRouter } from "next/navigation";
import { FaClock, FaLayerGroup } from "react-icons/fa";
import { courseDetails } from "../data";

const Page = ({ params }) => {
  const router = useRouter();
  const { slug } = params; // ✅ Correct way to access slug

  // Filter courses that match the slug (case-insensitive)
  const filteredCourses = courseDetails.filter((course) =>
    course.courseId.toLowerCase().includes(slug.toLowerCase())
  );

  return (
    <div className="container-fluid d-flex justify-content-center flex-wrap gap-4 mt-4">
      {filteredCourses.length > 0 ? (
        filteredCourses.map((course, index) => (
          <div className="card text-center" key={index}>
            <div className="card-body">
              <h1 className="text-warning">{course.title}</h1>
              <span className="badge bg-gradient bg-primary px-3 py-2 mx-1">
                <FaClock /> {course.duration}
              </span>
              <span className="badge bg-gradient bg-success px-3 py-2 mx-1">
                <FaLayerGroup /> {course.difficulty}
              </span>
              <div className="mt-3">
                <button
                  className="btn btn-warning"
                  onClick={() =>
                    router.push("/projects/poject_1_course_zone")
                  }
                >
                  Go Back
                </button>
              </div>
            </div>
          </div>
        ))
      ) : (
        <h2 className="text-danger">No courses found for "{slug}"</h2>
      )}
    </div>
  );
};

export default Page;
