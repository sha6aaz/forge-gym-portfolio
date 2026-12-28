"use client";

import { useState } from "react";
import { Check } from "lucide-react";

interface FormState {
  name: string;
  gymName: string;
  phone: string;
  city: string;
  message: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  gymName: "",
  phone: "",
  city: "",
  message: "",
};

export function PortfolioContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [submitted, setSubmitted] = useState(false);

  function validate(values: FormState) {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (values.name.trim().length < 2) {
      next.name = "Enter your full name.";
    }
    if (values.gymName.trim().length < 2) {
      next.gymName = "Enter your gym or studio name.";
    }
    const digits = values.phone.replace(/\D/g, "");
    if (digits.length < 10) {
      next.phone = "Enter a valid 10-digit phone or WhatsApp number.";
    }
    if (values.city.trim().length < 2) {
      next.city = "Enter your city.";
    }
    if (values.message.trim().length < 10) {
      next.message = "Share a short line about your gym and what you need.";
    }
    return next;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="border border-[#26262B] bg-[#121215] p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center bg-[#E05A2B] text-[#09090B]">
            <Check className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#F2F1EC]">
              Inquiry received for {form.gymName}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#9CA0AA]">
              Demo confirmation: this portfolio form runs locally and does not
              send messages to an external server yet. In a live build, this
              connects straight to your email or WhatsApp.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-2 border-t border-[#26262B] pt-4 font-mono text-xs text-[#9CA0AA] sm:grid-cols-2">
              <p>Name: {form.name}</p>
              <p>Phone: {form.phone}</p>
              <p>City: {form.city}</p>
              <p>Gym: {form.gymName}</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setForm(INITIAL_STATE);
                setErrors({});
                setSubmitted(false);
              }}
              className="mt-6 inline-flex min-h-[44px] items-center justify-center border border-[#26262B] bg-[#18181C] px-5 text-sm font-medium text-[#F2F1EC] transition-colors hover:border-[#F2F1EC]"
            >
              Send another inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[#26262B] bg-[#121215] p-5 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#9CA0AA]"
          >
            Your name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Rohan Kulkarni"
            className="min-h-[48px] w-full border border-[#26262B] bg-[#09090B] px-3.5 text-base text-[#F2F1EC] placeholder:text-[#5B5F69] focus:border-[#E05A2B] focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-[#E05A2B]">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-gym"
            className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#9CA0AA]"
          >
            Gym name
          </label>
          <input
            id="contact-gym"
            name="gymName"
            type="text"
            value={form.gymName}
            onChange={(e) => setForm({ ...form, gymName: e.target.value })}
            placeholder="Foundry Barbell Club"
            className="min-h-[48px] w-full border border-[#26262B] bg-[#09090B] px-3.5 text-base text-[#F2F1EC] placeholder:text-[#5B5F69] focus:border-[#E05A2B] focus:outline-none"
          />
          {errors.gymName && (
            <p className="mt-1.5 text-xs text-[#E05A2B]">{errors.gymName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#9CA0AA]"
          >
            Phone or WhatsApp
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+91 98200 12345"
            className="min-h-[48px] w-full border border-[#26262B] bg-[#09090B] px-3.5 text-base text-[#F2F1EC] placeholder:text-[#5B5F69] focus:border-[#E05A2B] focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-[#E05A2B]">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-city"
            className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#9CA0AA]"
          >
            City
          </label>
          <input
            id="contact-city"
            name="city"
            type="text"
            autoComplete="address-level2"
            value={form.city}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            placeholder="Mumbai"
            className="min-h-[48px] w-full border border-[#26262B] bg-[#09090B] px-3.5 text-base text-[#F2F1EC] placeholder:text-[#5B5F69] focus:border-[#E05A2B] focus:outline-none"
          />
          {errors.city && (
            <p className="mt-1.5 text-xs text-[#E05A2B]">{errors.city}</p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="mb-2 block text-xs font-medium uppercase tracking-wider text-[#9CA0AA]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us what kind of gym you run and which features you need (timetable, pricing, day pass form)."
          className="w-full border border-[#26262B] bg-[#09090B] px-3.5 py-3 text-base text-[#F2F1EC] placeholder:text-[#5B5F69] focus:border-[#E05A2B] focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-[#E05A2B]">{errors.message}</p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex min-h-[48px] items-center justify-center bg-[#E05A2B] px-7 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#EB6B3F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E05A2B]"
        >
          Request a gym website
        </button>
        <p className="text-xs text-[#9CA0AA]">
          Demo form only. Replies stay inside this preview.
        </p>
      </div>
    </form>
  );
}
