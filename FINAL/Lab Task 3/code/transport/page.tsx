"use client"
import {useEffect, useState} from "react";
import FormField from "./components/FormField";
import StrengthMeter from "./components/StrengthMeter";
import PassCard from "./components/PassCard";

import {FormValues, validate, FormFaults} from "./validate";

const initialValues: FormValues ={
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
}

type TouchedFields = Partial<Record<keyof FormValues, boolean>>;

const page = () => {
    return (
        <div>
            AIUB TRANSPORT PASS
        </div>
    );
};

export default page;