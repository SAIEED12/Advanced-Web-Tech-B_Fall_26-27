import Link from "next/link";
import { student, MAX_CREDITS, MAX_SEATS } from "./data";

const rules = [
  {
    no: 1,
    name: "No duplicate",
    check: "The course is not already registered",
    failure: "You have already taken <course>.",
  },
  {
    no: 2,
    name: "Prerequisite",
    check: "Every prerequisite is in your completed courses",
    failure: "Cannot take <course>. Prerequisite not completed: <prereq>.",
  },
  {
    no: 3,
    name: "Seat limit",
    check: `The course has fewer than ${MAX_SEATS} students`,
    failure: "<course> is FULL (40/40).",
  },
  {
    no: 4,
    name: "Credit limit",
    check: `Registered credits + course credits must be ${MAX_CREDITS} or less`,
    failure: `Cannot take <course>. Credit limit is 17 (you have <x> cr).`,
  },
];

export default function RegistrationHomePage() {
  return (
    <main className="space-y-6">
      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Welcome, {student.name}</h1>
        <dl className="mt-4 grid gap-2 text-sm text-slate-700 sm:grid-cols-3">
          <div>
            <dt className="font-semibold text-slate-500">Student ID</dt>
            <dd>{student.id}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="font-semibold text-slate-500">Completed courses</dt>
            <dd>{student.completed.join(", ")}</dd>
          </div>
        </dl>
        <Link
          href="/registration/register"
          className="mt-6 inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
        >
          Start registration
        </Link>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">Registration rules</h2>
        <p className="mt-1 text-sm text-slate-600">
          A course is added only when all four checks pass, in this order.
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500">
                <th className="py-2 pr-4">#</th>
                <th className="py-2 pr-4">Rule</th>
                <th className="py-2 pr-4">Check</th>
                <th className="py-2">If it fails</th>
              </tr>
            </thead>
            <tbody>
              {rules.map((rule) => (
                <tr key={rule.no} className="border-b border-slate-100 align-top">
                  <td className="py-3 pr-4 font-semibold text-slate-400">{rule.no}</td>
                  <td className="py-3 pr-4 font-semibold text-slate-800">{rule.name}</td>
                  <td className="py-3 pr-4 text-slate-700">{rule.check}</td>
                  <td className="py-3 text-red-700">{rule.failure}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
