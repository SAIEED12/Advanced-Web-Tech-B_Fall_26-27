import Link from "next/link";
import { notFound } from "next/navigation";
import { initialCourses, student, MAX_SEATS } from "../../data";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const course = initialCourses.find((c) => c.code.replace(" ", "-") === code);

  if (!course) {
    notFound();
  }

  const missing = course.prereq.find((p) => !student.completed.includes(p));

  return (
    <main className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm text-slate-500">
        <Link href="/registration/courses" className="text-blue-700 underline hover:text-blue-500">
          ← Back to courses
        </Link>
      </p>
      <h1 className="mt-3 text-2xl font-bold text-slate-900">
        {course.code} — {course.name}
      </h1>
      <dl className="mt-4 grid gap-3 text-sm text-slate-700 sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-slate-500">Credits</dt>
          <dd>{course.credits}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-500">Prerequisite</dt>
          <dd>{course.prereq.length > 0 ? course.prereq.join(", ") : "None"}</dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-500">Seats</dt>
          <dd>
            {course.enrolled}/{MAX_SEATS}{" "}
            {course.enrolled >= MAX_SEATS ? (
              <span className="font-semibold text-red-700">FULL</span>
            ) : (
              <span className="text-emerald-700">{MAX_SEATS - course.enrolled} seats left</span>
            )}
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-slate-500">Eligibility for {student.name}</dt>
          <dd>
            {missing ? (
              <span className="font-semibold text-red-700">
                Not eligible: missing {missing}
              </span>
            ) : (
              <span className="font-semibold text-emerald-700">Eligible</span>
            )}
          </dd>
        </div>
      </dl>
    </main>
  );
}
