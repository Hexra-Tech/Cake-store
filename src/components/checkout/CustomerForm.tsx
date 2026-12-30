import React, { useState } from "react";
import type { ChangeEvent } from "react";

export type CustomerData = {
  name: string;
  email: string;
  phone: string;
  address: string;
};

type CustomerFormProps = {
  onChange: (data: CustomerData | null) => void;
  initialValues?: CustomerData;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/i;
const PHONE_REGEX = /^(?:0\d{9}|\+?[1-9]\d{7,14})$/;

export const CustomerForm: React.FC<CustomerFormProps> = ({
  onChange,
  initialValues,
}) => {
  const [formData, setFormData] = useState<CustomerData>(
    initialValues ?? { name: "", email: "", phone: "", address: "" },
  );
  const [emailError, setEmailError] = useState<string | null>(null);
  const [phoneError, setPhoneError] = useState<string | null>(null);

  const isComplete =
    formData.name.trim().length > 0 &&
    EMAIL_REGEX.test(formData.email) &&
    PHONE_REGEX.test(formData.phone);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);

    if (name === "email") {
      setEmailError(
        value && !EMAIL_REGEX.test(value) ? "Please enter a valid email address." : null,
      );
    }
    if (name === "phone") {
      setPhoneError(
        value && !PHONE_REGEX.test(value)
          ? "Enter a valid phone number with country code or a 10-digit local number."
          : null,
      );
    }

    const complete =
      updated.name.trim().length > 0 &&
      EMAIL_REGEX.test(updated.email) &&
      PHONE_REGEX.test(updated.phone);
    onChange(complete ? updated : null);
  };

  return (
    <div className="space-y-3">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="relative">
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            className="peer w-full rounded-xl border border-[#eadde1] bg-[#fffdfd] px-4 pb-2 pt-5 text-base text-[#18181b] placeholder-transparent transition focus:border-[#e61e5b] focus:outline-none focus:ring-2 focus:ring-[#e61e5b]/15"
            placeholder="Full Name"
            required
          />
          <label
            htmlFor="name"
            className="absolute left-4 top-2 text-xs text-[#71666a] transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#e61e5b]"
          >
            Full Name <span className="text-rose-500">*</span>
          </label>
        </div>

        <div className="relative">
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={formData.phone}
            onChange={handleChange}
            aria-invalid={!!phoneError}
            className="peer w-full rounded-xl border border-[#eadde1] bg-[#fffdfd] px-4 pb-2 pt-5 text-base text-[#18181b] placeholder-transparent transition focus:border-[#e61e5b] focus:outline-none focus:ring-2 focus:ring-[#e61e5b]/15"
            placeholder="Phone Number"
            required
          />
          <label
            htmlFor="phone"
            className="absolute left-4 top-2 text-xs text-[#71666a] transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#e61e5b]"
          >
            Phone Number <span className="text-rose-500">*</span>
          </label>
          {phoneError && <p className="mt-1 text-xs text-red-600">{phoneError}</p>}
        </div>

        <div className="relative">
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            aria-invalid={!!emailError}
            className="peer w-full rounded-xl border border-[#eadde1] bg-[#fffdfd] px-4 pb-2 pt-5 text-base text-[#18181b] placeholder-transparent transition focus:border-[#e61e5b] focus:outline-none focus:ring-2 focus:ring-[#e61e5b]/15"
            placeholder="Email"
            required
          />
          <label
            htmlFor="email"
            className="absolute left-4 top-2 text-xs text-[#71666a] transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-[#e61e5b]"
          >
            Email <span className="text-rose-500">*</span>
          </label>
          {emailError && <p className="mt-1 text-xs text-red-600">{emailError}</p>}
        </div>
      </div>
      <p role="status" className="text-xs text-[#71666a]">
        {isComplete
          ? "Your customer details are saved automatically."
          : "Your details save automatically as you complete the fields."}
      </p>
    </div>
  );
};

export default CustomerForm;
