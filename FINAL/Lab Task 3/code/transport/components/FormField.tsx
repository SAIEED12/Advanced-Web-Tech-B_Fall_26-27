"use client";

import React from "react";

type FormFieldProps = {
    label: string;
    name: string;
    type?: string;
    value: string;
    error?: string;
    touched?: boolean;
    onChange: (value: string) => void;
    onBlur: ()=> void;
    placeholder?: string;
    children?: React.ReactNode;
}

export default function FormField({
    label, name, type = "text", value, error, touched, onChange, onBlur, placeholder, children, }: FormFieldProps) {
        const inputClass = error?"border-red-500 focus:ring-red-red-500":touched? "border-green-500 focus:ring-green-500"
        : "border-gray-300 focus:ring-blue-500";
        return(
            <div className="w-full">
                <label htmlFor={name} className="mb-2 block text-sm font-medium text-gray-700">
                    {label}
                </label>
                {children? (children):
                (
                    <input id={name}
                    name={name}
                    type={type}
                    value={value}
                    placeholder={placeholder}
                    onChange={(e)=> onChange(e.target.value)}
                    onBlur={onBlur}
                    className={`w-full rounded-lg border bg-white px-4 py-3 text-sm outline-none transition focus:ring-2${inputClass}`}
                    />

                )}
                {error && (<p className="mt-1 text-xs font-medium text-red-600">{error}</p>
            )}
            </div>
        )
    }