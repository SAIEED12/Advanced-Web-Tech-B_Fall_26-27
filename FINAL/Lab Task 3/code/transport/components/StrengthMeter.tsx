"use client";

type StrengthMeterProps={
    password: string;
}

export default function StrengthMeter({password,}: StrengthMeterProps) {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;

    const strengthStyles = {
    0: {
      width: "w-0",
      color: "bg-gray-200",
      text: "",
    },
    1: {
      width: "w-1/3",
      color: "bg-red-500",
      text: "Weak",
    },
    2: {
      width: "w-2/3",
      color: "bg-yellow-400",
      text: "Medium",
    },
    3: {
      width: "w-full",
      color: "bg-green-500",
      text: "Strong",
    },
  };

  const current = strengthStyles[strength as keyof typeof strengthStyles];

  return (
    <div className="mt-2">
        <div className="h-2 w-full overflow-hidden rounded-full bg-gray-200">
            <div className={`h-full rounded-full transition-all duration-300 ${current.width} ${current.color}`}/>
            {password.length > 0 && (
                <p className="mt-1 text-xs font-medium text-gray-600">Password Strength: {current.text} </p>
            )}
        </div>
    </div>
  )
}