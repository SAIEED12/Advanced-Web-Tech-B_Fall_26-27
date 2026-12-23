"use client";

import {FormValues} from "../validate";

type PassCardProps = {
    data: FormValues;
    onReset: ()=> void;
};

export default function PassCard({data, onReset}: PassCardProps) {
    const totalFee = Number(data.months)*1500

    return(
        <div className="w-full max-w-xl rounded-2xl border-t-8 border-green-500 bg-white p-8 shadow-xl">
            <div className="mb-6 text-center">
                <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">
                    ✓
                </div>
                <h2 className="text-2xl font-bold text-green-700">Application Successful</h2>
                <p className="mt-2 text-sm text-gray-500">Your AIUB Transport Pass application has been submitted.</p>

            </div>

            <div className="space-y-4 rounded-xl bg-gray-50 p-6">
                <p className="border-b border-gray-200 pb-3 text-gray-700">
                    <span className="font-semibold">Full Name: </span>
                    {data.fullName}
                </p>
                <p className="border-b border-gray-200 pb-3 text-gray-700">
                    <span className="font-semibold">Student ID: </span>
                    {data.studentId}
                </p>
                <p className="border-b border-gray-200 pb-3 text-gray-700">
                    <span className="font-semibold">Route: </span>
                    {data.route}
                </p>
                <p className="border-b border-gray-200 pb-3 text-gray-700">
                    <span className="font-semibold">Slot: </span>
                    {data.slot}
                </p>
                <p className="border-b border-gray-200 pb-3 text-gray-700">
                    <span className="font-semibold">Months: </span>
                    {data.months}
                </p>

                <p className="pt-2 text-xl font-bold text-green-700">
                    Total fare payable: {totalFee.toLocaleString("en-BD")} Tk
                </p>
            </div>
            <button onClick={onReset} className="mt-6 w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
                Apply Again
            </button>
        </div>
    )
}