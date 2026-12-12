"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { profile } from "../data/profile";

type FormField = "name" | "email" | "message";
type FormValues = Record<FormField, string>;
type FormErrors = Record<FormField, string>;

const initialValues: FormValues = {
  name: "",
  email: "",
  message: "",
};

const initialErrors: FormErrors = {
  name: "",
  email: "",
  message: "",
};

const validateField = (field: FormField, value: string) => {
  if (!value.trim()) {
    return `${field === "message" ? "Message" : field[0].toUpperCase() + field.slice(1)} is required.`;
  }

  if (field === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
    return "Enter a valid email address.";
  }

  return "";
};

const ContactForm = () => {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>(initialErrors);
  const [touched, setTouched] = useState<Record<FormField, boolean>>({
    name: false,
    email: false,
    message: false,
  });
  const isFormValid =
    !validateField("name", values.name) &&
    !validateField("email", values.email) &&
    !validateField("message", values.message);

  const handleChange =
    (field: FormField) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.currentTarget.value;
      setValues((current) => ({ ...current, [field]: value }));

      if (touched[field]) {
        setErrors((current) => ({
          ...current,
          [field]: validateField(field, value),
        }));
      }
    };

  const handleBlur = (field: FormField) => {
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors((current) => ({
      ...current,
      [field]: validateField(field, values[field]),
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {
      name: validateField("name", values.name),
      email: validateField("email", values.email),
      message: validateField("message", values.message),
    };

    setErrors(nextErrors);
    setTouched({ name: true, email: true, message: true });

    if (Object.values(nextErrors).some(Boolean)) {
      return;
    }

    const subject = `Portfolio contact from ${values.name.trim()}`;
    const body = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      "",
      values.message.trim(),
    ].join("\n");
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#20251f]/15 bg-[#eeefe7] px-6 py-20 dark:border-white/15 dark:bg-[#1e241e] sm:px-10 sm:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-3xl">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-[#70766b] dark:text-[#a8ada2]">
          Get in touch
        </p>
        <h2
          id="contact-heading"
          className="text-3xl font-medium tracking-tight sm:text-4xl"
        >
          Contact
        </h2>
        <p className="mt-4 text-base leading-7 text-[#62685f] dark:text-[#b7bdb2]">
          Have an opportunity or a project in mind? Send me a message.
        </p>

        <form noValidate onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label htmlFor="contact-name" className="text-sm font-medium">
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={values.name}
              onChange={handleChange("name")}
              onBlur={() => handleBlur("name")}
              aria-invalid={touched.name && Boolean(errors.name)}
              aria-describedby={touched.name && errors.name ? "contact-name-error" : undefined}
              className="mt-2 w-full rounded-md border border-[#20251f]/20 bg-white px-4 py-3 text-[#20251f] outline-none transition focus:border-[#82904c] focus:ring-2 focus:ring-[#82904c]/20 dark:border-white/20 dark:bg-[#151914] dark:text-[#f3f2ea] dark:focus:border-[#b8c68a] dark:focus:ring-[#b8c68a]/20"
            />
            {touched.name && errors.name && (
              <p
                id="contact-name-error"
                role="alert"
                className="mt-2 text-sm text-red-700 dark:text-red-300"
              >
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={values.email}
              onChange={handleChange("email")}
              onBlur={() => handleBlur("email")}
              aria-invalid={touched.email && Boolean(errors.email)}
              aria-describedby={touched.email && errors.email ? "contact-email-error" : undefined}
              className="mt-2 w-full rounded-md border border-[#20251f]/20 bg-white px-4 py-3 text-[#20251f] outline-none transition focus:border-[#82904c] focus:ring-2 focus:ring-[#82904c]/20 dark:border-white/20 dark:bg-[#151914] dark:text-[#f3f2ea] dark:focus:border-[#b8c68a] dark:focus:ring-[#b8c68a]/20"
            />
            {touched.email && errors.email && (
              <p
                id="contact-email-error"
                role="alert"
                className="mt-2 text-sm text-red-700 dark:text-red-300"
              >
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-message" className="text-sm font-medium">
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              required
              value={values.message}
              onChange={handleChange("message")}
              onBlur={() => handleBlur("message")}
              aria-invalid={touched.message && Boolean(errors.message)}
              aria-describedby={
                touched.message && errors.message ? "contact-message-error" : undefined
              }
              className="mt-2 w-full resize-y rounded-md border border-[#20251f]/20 bg-white px-4 py-3 text-[#20251f] outline-none transition focus:border-[#82904c] focus:ring-2 focus:ring-[#82904c]/20 dark:border-white/20 dark:bg-[#151914] dark:text-[#f3f2ea] dark:focus:border-[#b8c68a] dark:focus:ring-[#b8c68a]/20"
            />
            {touched.message && errors.message && (
              <p
                id="contact-message-error"
                role="alert"
                className="mt-2 text-sm text-red-700 dark:text-red-300"
              >
                {errors.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={!isFormValid}
            className="rounded-full bg-[#20251f] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#82904c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#82904c] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#dce7dc] dark:text-[#20251f] dark:hover:bg-[#b8c68a]"
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
