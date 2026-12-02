import type { ReactNode } from "react";
import Link from "next/link";

export default function RegistrationLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6">
      <header className="mb-6 rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          AIUB Course Registration
        </p>
        <nav className="mt-3 flex flex-wrap gap-2">
          <Link
            href="/registration"
            className="rounded-md bg-slate-800 px-3 py-2 text-sm font-medium text-white hover:bg-slate-700"
          >
            Home
          </Link>
          <Link
            href="/registration/courses"
            className="rounded-md bg-slate-100 px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-200"
          >
            Courses
          </Link>
          <Link
            href="/registration/courses/CSC-2106"
            className="rounded-md bg-slate-100 px-3 py-2 text-sm font-medium text-slate-800 hover:bg-slate-200"
          >
            Course Detail
          </Link>
          <Link
            href="/registration/register"
            className="rounded-md bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-500"
          >
            Register
          </Link>
        </nav>
      </header>
      {children}
    </div>
  );
}
