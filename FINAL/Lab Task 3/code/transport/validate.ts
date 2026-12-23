export type FormValues = {
    fullName: string;
    studentId: string;
    email: string;
    mobile: string;
    route: string;
    slot: string;
    months: string;
    password: string;
    confirmPassword: string;
    terms: boolean;
}

export type FormFaults = Partial<Record<keyof FormValues, string>>;

export function validate(values: FormValues): FormFaults {
    const faults: FormFaults = {};

    if(!/^[A-Za-z ]{3,}$/.test(values.fullName.trim()))
    {
        faults.fullName = "Enter your full name(Letters only)";
    }

    if(!/^\d{2}-\d{5}-\d$/.test(values.studentId))
    {
        faults.studentId = "ID must look like 20-12345-6";
    }

    if(!/^[^\s@]+@student\.aiub\.edu$/i.test(values.email))
    {
        faults.email = "Use your AIUB student email";
    }

    if(!/^01[3-9]\d{8}$/.test(values.mobile))
    {
        faults.mobile = "Enter a valid BD mobile number";
    }

    const routes = [
        "Uttara",
        "Mirpur",
        "Dhanmondi",
        "Banasree",
        "Mohammadpur",
    ]

    if(!routes.includes(values.route))
    {
        faults.route = "Select a route";
    }

    const slots = [
        "7:00 AM",
        "8:30 AM",
        "10:00 AM",
    ]

    if(!slots.includes(values.slot))
    {
        faults.slot = "Choose a pickup slot"
    }

    if(!/^[1-6]$/.test(values.months) || !Number.isInteger(Number(values.months)))
    {
        faults.months = "Months must be 1 to 6";
    }

    if(values.password.length < 8 || !/[A-Z]/.test(values.password) ||
    !/\d/.test(values.password) )
    {
        faults.password = "Weak Password"
    }

    if(!values.confirmPassword || values.confirmPassword !== values.password)
    {
        faults.confirmPassword = "Passwords do not match";
    }

    if(!values.terms)
    {
        faults.terms = "You must accept the Transport RUles";
    }
    

    return faults;
}