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
      className="border-t border-slate-200 bg-slate-50/90 px-6 py-20 dark:border-neon-cyan/20 dark:bg-transparent sm:px-10 sm:py-28 lg:px-12"
    >
      <div className="glass mx-auto max-w-3xl rounded-2xl border-slate-200 p-6 dark:border-neon-cyan/20 sm:p-10">
        <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-cyan-800 before:mr-2 before:content-['//'] dark:text-neon-cyan">
          Get in touch
        </p>
        <h2
          id="contact-heading"
          className="text-3xl font-medium tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl"
        >
          Contact
        </h2>
        <p className="mt-4 text-base leading-7 text-slate-600 dark:text-slate-300">
          Have an opportunity or a project in mind? Send me a message.
        </p>

        <form noValidate onSubmit={handleSubmit} className="mt-8 space-y-6">
          <div>
            <label htmlFor="contact-name" className="font-mono text-sm font-medium text-slate-800 dark:text-slate-200">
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
              className="glass mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-cyan-700 focus-visible:ring-2 focus-visible:ring-cyan-700 dark:border-neon-cyan/30 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-neon-cyan dark:focus-visible:ring-neon-cyan"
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
            <label htmlFor="contact-email" className="font-mono text-sm font-medium text-slate-800 dark:text-slate-200">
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
              className="glass mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-500 focus:border-cyan-700 focus-visible:ring-2 focus-visible:ring-cyan-700 dark:border-neon-cyan/30 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-neon-cyan dark:focus-visible:ring-neon-cyan"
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
            <label htmlFor="contact-message" className="font-mono text-sm font-medium text-slate-800 dark:text-slate-200">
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
              className="glass mt-2 w-full resize-y rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-700 focus-visible:ring-2 focus-visible:ring-cyan-700 dark:border-neon-cyan/30 dark:text-slate-100 dark:focus:border-neon-cyan dark:focus-visible:ring-neon-cyan"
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
            className="glow-cyan rounded-full bg-neon-cyan px-6 py-3 font-mono text-sm font-semibold text-void transition-colors hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700 dark:focus-visible:outline-neon-cyan disabled:cursor-not-allowed disabled:opacity-50"
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactForm;
