"use client";

const TRANSIT_KEY = "AWT-26";

import { useState } from "react";
import type { FormEvent } from "react";

import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard from "./components/PassCard";

import {
  FormValues,
  FormFaults,
  validate,
} from "./validate";

const initialValues: FormValues = {
  fullName: "",
  studentId: "",
  email: "",
  mobile: "",
  route: "",
  slot: "",
  months: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

type TouchedFields = Partial<
  Record<keyof FormValues, boolean>
>;

export default function TransportPage() {
  const [values, setValues] = useState<FormValues>(initialValues);

  const [formFaults, setFormFaults] = useState<FormFaults>(
    () => validate(initialValues)
  );

  const [touched, setTouched] = useState<TouchedFields>({});

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    field: keyof FormValues,
    value: string | boolean
  ) => {
    const updatedValues = {
      ...values,
      [field]: value,
    };

    setValues(updatedValues);
    setFormFaults(validate(updatedValues));
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((previous) => ({
      ...previous,
      [field]: true,
    }));
  };

  const isFormValid = Object.keys(formFaults).length === 0;

  const errorCount = Object.keys(formFaults).filter(
    (field) => touched[field as keyof FormValues]
  ).length;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const allTouched: TouchedFields = {
      fullName: true,
      studentId: true,
      email: true,
      mobile: true,
      route: true,
      slot: true,
      months: true,
      password: true,
      confirmPassword: true,
      terms: true,
    };

    setTouched(allTouched);

    const currentFaults = validate(values);
    setFormFaults(currentFaults);

    if (Object.keys(currentFaults).length === 0) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setValues(initialValues);
    setFormFaults(validate(initialValues));
    setTouched({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <main
        data-transit-key={TRANSIT_KEY}
        className="flex min-h-screen items-center justify-center bg-gray-100 p-4"
      >
        <PassCard data={values} onReset={handleReset} />
      </main>
    );
  }

  return (
    <main
      data-transit-key={TRANSIT_KEY}
      className="flex min-h-screen items-center justify-center bg-gray-100 px-4 py-10"
    >
      <div className="w-full max-w-4xl rounded-2xl bg-white p-6 shadow-xl sm:p-8">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-blue-100 text-3xl">
            🚌
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            AIUB Transport Pass
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Apply for your monthly university bus pass
          </p>

          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-blue-600" />
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <FormField
              label="Full Name"
              name="fullName"
              value={values.fullName}
              error={touched.fullName ? formFaults.fullName : ""}
              touched={touched.fullName}
              placeholder="Enter your full name"
              onChange={(value) => handleChange("fullName", value)}
              onBlur={() => handleBlur("fullName")}
            />

            <FormField
              label="Student ID"
              name="studentId"
              value={values.studentId}
              error={touched.studentId ? formFaults.studentId : ""}
              touched={touched.studentId}
              placeholder="23-51234-1"
              onChange={(value) => handleChange("studentId", value)}
              onBlur={() => handleBlur("studentId")}
            />

            <FormField
              label="AIUB Email"
              name="email"
              type="email"
              value={values.email}
              error={touched.email ? formFaults.email : ""}
              touched={touched.email}
              placeholder="yourname@student.aiub.edu"
              onChange={(value) => handleChange("email", value)}
              onBlur={() => handleBlur("email")}
            />

            <FormField
              label="Mobile Number"
              name="mobile"
              type="tel"
              value={values.mobile}
              error={touched.mobile ? formFaults.mobile : ""}
              touched={touched.mobile}
              placeholder="01XXXXXXXXX"
              onChange={(value) => handleChange("mobile", value)}
              onBlur={() => handleBlur("mobile")}
            />

            <FormField
              label="Select Route"
              name="route"
              value={values.route}
              error={touched.route ? formFaults.route : ""}
              touched={touched.route}
              onChange={(value) => handleChange("route", value)}
              onBlur={() => handleBlur("route")}
            >
              <select
                id="route"
                name="route"
                value={values.route}
                onChange={(e) => handleChange("route", e.target.value)}
                onBlur={() => handleBlur("route")}
                className={`w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none transition focus:ring-2 ${
                  touched.route && formFaults.route
                    ? "border-red-500 focus:ring-red-200"
                    : touched.route
                    ? "border-green-500 focus:ring-green-200"
                    : "border-gray-300 focus:border-blue-500 focus:ring-blue-200"
                }`}
              >
                <option value="">Choose your route</option>
                <option value="Uttara">Uttara</option>
                <option value="Mirpur">Mirpur</option>
                <option value="Dhanmondi">Dhanmondi</option>
                <option value="Banasree">Banasree</option>
                <option value="Mohammadpur">Mohammadpur</option>
              </select>
            </FormField>

            <FormField
              label="Pickup Slot"
              name="slot"
              value={values.slot}
              error={touched.slot ? formFaults.slot : ""}
              touched={touched.slot}
              onChange={(value) => handleChange("slot", value)}
              onBlur={() => handleBlur("slot")}
            >
              <div className="flex flex-wrap gap-4 rounded-lg border border-gray-300 p-3">
                {["7:00 AM", "8:30 AM", "10:00 AM"].map(
                  (slot, index) => (
                    <label
                      key={slot}
                      className="flex cursor-pointer items-center gap-2 text-sm text-gray-700"
                    >
                      <input
                        type="radio"
                        id={`slot-${index}`}
                        name="slot"
                        value={slot}
                        checked={values.slot === slot}
                        onChange={(e) =>
                          handleChange("slot", e.target.value)
                        }
                        onBlur={() => handleBlur("slot")}
                        className="h-4 w-4 accent-blue-600"
                      />
                      {slot}
                    </label>
                  )
                )}
              </div>
            </FormField>

            <FormField
              label="Number of Months"
              name="months"
              type="number"
              value={values.months}
              error={touched.months ? formFaults.months : ""}
              touched={touched.months}
              placeholder="Enter 1 to 6"
              onChange={(value) => handleChange("months", value)}
              onBlur={() => handleBlur("months")}
            />

            <FormField
              label="Password"
              name="password"
              value={values.password}
              error={touched.password ? formFaults.password : ""}
              touched={touched.password}
              onChange={(value) => handleChange("password", value)}
              onBlur={() => handleBlur("password")}
            >
              <input
                id="password"
                name="password"
                type="password"
                value={values.password}
                placeholder="Create a password"
                onChange={(e) =>
                  handleChange("password", e.target.value)
                }
                onBlur={() => handleBlur("password")}
                className={`w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none transition focus:ring-2 ${
                  touched.password && formFaults.password
                    ? "border-red-500 focus:ring-red-200"
                    : touched.password
                    ? "border-green-500 focus:ring-green-200"
                    : "border-gray-300 focus:border-blue-500 focus:ring-blue-200"
                }`}
              />
              <StrengthMeter password={values.password} />
            </FormField>

            <FormField
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={values.confirmPassword}
              error={
                touched.confirmPassword
                  ? formFaults.confirmPassword
                  : ""
              }
              touched={touched.confirmPassword}
              placeholder="Confirm your password"
              onChange={(value) =>
                handleChange("confirmPassword", value)
              }
              onBlur={() => handleBlur("confirmPassword")}
            />
          </div>

          <div className="mt-6">
            <FormField
              label="Terms and Conditions"
              name="terms"
              value=""
              error={touched.terms ? formFaults.terms : ""}
              touched={touched.terms}
              onChange={() => {}}
              onBlur={() => handleBlur("terms")}
            >
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  checked={values.terms}
                  onChange={(e) =>
                    handleChange("terms", e.target.checked)
                  }
                  onBlur={() => handleBlur("terms")}
                  className="mt-1 h-4 w-4 accent-blue-600"
                />

                <span className="text-sm text-gray-600">
                  I accept the AIUB transport rules and regulations.
                </span>
              </label>
            </FormField>
          </div>

          {errorCount > 0 && (
            <p className="mt-5 text-sm font-semibold text-red-600">
              {errorCount}{" "}
              {errorCount === 1 ? "field" : "fields"} need attention
            </p>
          )}

          <button
            type="submit"
            disabled={!isFormValid}
            className={`mt-5 w-full rounded-lg px-6 py-3 font-semibold text-white transition ${
              isFormValid
                ? "cursor-pointer bg-blue-600 hover:bg-blue-700"
                : "cursor-not-allowed bg-gray-400"
            }`}
          >
            Apply for Transport Pass
          </button>

          <p className="mt-4 text-center text-xs text-gray-400">
            Monthly Transport Fee: Tk 1,500
          </p>
        </form>
      </div>
    </main>
  );
}
