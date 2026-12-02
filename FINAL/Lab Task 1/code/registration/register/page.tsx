"use client";

import { useState } from "react";
import { initialCourses, student, MAX_CREDITS, MAX_SEATS, type Course } from "../data";

type Message = {
  text: string;
  success: boolean;
};

type CourseRowProps = {
  course: Course;
  onTake: (code: string) => void;
};

function CourseRow({ course, onTake }: CourseRowProps) {
  const isFull = course.enrolled >= MAX_SEATS;

  return (
    <tr className="border-b border-slate-100 align-top">
      <td className="py-3 pr-4 font-semibold text-slate-900">{course.code}</td>
      <td className="py-3 pr-4 text-slate-700">{course.name}</td>
      <td className="py-3 pr-4 text-slate-700">{course.credits}</td>
      <td className="py-3 pr-4 text-slate-700">
        {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}
      </td>
      <td className="py-3 pr-4 text-slate-700">
        {course.enrolled}/{MAX_SEATS}{" "}
        <span className={isFull ? "font-semibold text-red-700" : "text-emerald-700"}>
          {isFull ? "FULL" : `${MAX_SEATS - course.enrolled} seats left`}
        </span>
      </td>
      <td className="py-3">
        <button
          type="button"
          onClick={() => onTake(course.code)}
          className="rounded-md bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-blue-500"
        >
          Take
        </button>
      </td>
    </tr>
  );
}

type RegisteredListProps = {
  registered: Course[];
  totalCredits: number;
  onDrop: (code: string) => void;
};

function RegisteredList({ registered, totalCredits, onDrop }: RegisteredListProps) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-slate-900">Registered courses</h2>
        <p className="text-sm font-semibold text-slate-700">
          Total credits: {totalCredits} / {MAX_CREDITS}
        </p>
      </div>

      {registered.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">No courses registered yet.</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {registered.map((course) => (
            <li
              key={course.code}
              className="flex items-center justify-between gap-4 rounded-md border border-slate-200 px-3 py-2 text-sm"
            >
              <span className="text-slate-800">
                <span className="font-semibold">{course.code}</span> — {course.name} (
                {course.credits} cr)
              </span>
              <button
                type="button"
                onClick={() => onDrop(course.code)}
                className="rounded-md bg-slate-200 px-3 py-1 font-semibold text-slate-800 hover:bg-slate-300"
              >
                Drop
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default function RegisterPage() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [registered, setRegistered] = useState<Course[]>([]);
  const [message, setMessage] = useState<Message | null>(null);

  const totalCredits = registered.reduce((sum, course) => sum + course.credits, 0);

  function handleTake(code: string) {
    const course = courses.find((c) => c.code === code);
    if (!course) return;

    // Rule 1: no duplicate
    if (registered.some((c) => c.code === code)) {
      setMessage({ text: `You have already taken ${code}.`, success: false });
      return;
    }

    // Rule 2: prerequisite 
    const missing = course.prereq.find((p) => !student.completed.includes(p));
    if (missing) {
      setMessage({
        text: `Cannot take ${code}. Prerequisite not completed: ${missing}.`,
        success: false,
      });
      return;
    }

    // Rule 3: seat limit
    if (course.enrolled >= MAX_SEATS) { 
      setMessage({ text: `${code} is FULL (40/40).`, success: false });
      return;
    }

    // Rule 4: credit limit
    if (totalCredits + course.credits > MAX_CREDITS) {
      setMessage({
        text: `Cannot take ${code}. Credit limit is 17 (you have ${totalCredits} cr).`,
        success: false,
      });
      return;
    }

    const updated = { ...course, enrolled: course.enrolled + 1 };
    setCourses(courses.map((c) => (c.code === code ? updated : c)));
    setRegistered([...registered, updated]);
    setMessage({ text: `${code} registered successfully.`, success: true });
  }

  function handleDrop(code: string) {
    if (!registered.some((c) => c.code === code)) return;

    setRegistered(registered.filter((c) => c.code !== code));
    setCourses(courses.map((c) => (c.code === code ? { ...c, enrolled: c.enrolled - 1 } : c)));
    setMessage({ text: `${code} dropped.`, success: true });
  }

  return (
    <main className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Register courses</h1>
        <p className="mt-1 text-sm text-slate-600">
          Student: {student.name} ({student.id}) — completed: {student.completed.join(", ")}
        </p>

        <div aria-live="polite" className="mt-4">
          {message && (
            <p
              className={
                message.success
                  ? "rounded-md border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800"
                  : "rounded-md border border-red-300 bg-red-50 px-4 py-3 text-sm font-semibold text-red-800"
              }
            >
              {message.text}
            </p>
          )}
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2 pr-4">Code</th>
                <th className="py-2 pr-4">Course name</th>
                <th className="py-2 pr-4">Credits</th>
                <th className="py-2 pr-4">Prerequisite</th>
                <th className="py-2 pr-4">Seats</th>
                <th className="py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course) => (
                <CourseRow key={course.code} course={course} onTake={handleTake} />
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <RegisteredList
        registered={registered}
        totalCredits={totalCredits}
        onDrop={handleDrop}
      />
    </main>
  );
}
