'use client';

import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import CourseLoader from "./loading";
import CourseCard from "./CourseCard";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function getCourses() {
      try {
        const { data, error } = await supabase
          .from("courses")
          .select("*");

        if (error) throw error;
        setCourses(data);
      } catch (err) {
        console.error("Error fetching courses:", err.message);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    getCourses();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
        {[1, 2, 3].map((i) => <CourseLoader key={i} />)}
      </div>
    );
  }

  if (error) {
    return (
      <div className="m-6 rounded-2xl border border-amber-400/20 bg-amber-400/10 p-5 text-sm text-amber-200">
        Could not load courses: {error}
      </div>
    );
  }

  if (courses.length === 0) {
    return (
      <div className="m-6 rounded-2xl border border-slate-800 bg-slate-900/80 p-5 text-sm text-slate-400">
        No courses found. Add rows to the Supabase courses table.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
      {courses.map((course) => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
}
