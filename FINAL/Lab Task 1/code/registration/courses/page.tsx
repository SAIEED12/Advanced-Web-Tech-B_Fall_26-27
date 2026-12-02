import Link from "next/link";
import { initialCourses, MAX_SEATS } from "../data";

export default function CoursesPage() {
  return (
    <main className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-bold text-slate-900">Offered courses</h1>
      <p className="mt-1 text-sm text-slate-600">
        All {initialCourses.length} courses offered this semester. Click a course code for details.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500">
              <th className="py-2 pr-4">Code</th>
              <th className="py-2 pr-4">Course name</th>
              <th className="py-2 pr-4">Credits</th>
              <th className="py-2 pr-4">Prerequisite</th>
              <th className="py-2">Seats</th>
            </tr>
          </thead>
          <tbody>
            {initialCourses.map((course) => {
              const isFull = course.enrolled >= MAX_SEATS;
              return (
                <tr key={course.code} className="border-b border-slate-100 align-top">
                  <td className="py-3 pr-4">
                    <Link
                      href={`/registration/courses/${course.code.replace(" ", "-")}`}
                      className="font-semibold text-blue-700 underline hover:text-blue-500"
                    >
                      {course.code}
                    </Link>
                  </td>
                  <td className="py-3 pr-4 text-slate-800">{course.name}</td>
                  <td className="py-3 pr-4 text-slate-700">{course.credits}</td>
                  <td className="py-3 pr-4 text-slate-700">
                    {course.prereq.length > 0 ? course.prereq.join(", ") : "None"}
                  </td>
                  <td className="py-3 text-slate-700">
                    <span>
                      {course.enrolled}/{MAX_SEATS}
                    </span>{" "}
                    <span
                      className={
                        isFull
                          ? "font-semibold text-red-700"
                          : "text-emerald-700"
                      }
                    >
                      {isFull ? "FULL" : `${MAX_SEATS - course.enrolled} seats left`}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </main>
  );
}
