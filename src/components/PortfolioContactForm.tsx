"use client";

import { useEffect, useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import { PACKAGE_CHIPS, STYLE_CHIPS, type PackageId } from "@/data/gyms";

interface FormState {
  name: string;
  gymName: string;
  phone: string;
  city: string;
  style: string;
  pkg: PackageId;
  message: string;
}

const INITIAL_STATE: FormState = {
  name: "",
  gymName: "",
  phone: "",
  city: "",
  style: "iron",
  pkg: "flagship",
  message: "",
};

export function PortfolioContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handlePackageSelect = (event: Event) => {
      const customEvent = event as CustomEvent<PackageId>;
      if (
        customEvent.detail === "starter" ||
        customEvent.detail === "flagship" ||
        customEvent.detail === "custom"
      ) {
        setForm((prev) => ({ ...prev, pkg: customEvent.detail }));
        setSubmitted(false);
      }
    };

    window.addEventListener("forge:select-package", handlePackageSelect);
    return () =>
      window.removeEventListener("forge:select-package", handlePackageSelect);
  }, []);

  const selectedStyle =
    STYLE_CHIPS.find((chip) => chip.id === form.style) ?? STYLE_CHIPS[0];
  const selectedPackage =
    PACKAGE_CHIPS.find((chip) => chip.id === form.pkg) ?? PACKAGE_CHIPS[1];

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
      <div className="card-swap-enter rounded-2xl border border-[#2C2C34] bg-[#121216] p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-[#09090B]"
            style={{
              backgroundColor:
                selectedStyle.id === "pulse" ? "#DC2626" : selectedStyle.color,
              color: selectedStyle.id === "pulse" ? "#FFFFFF" : "#09090B",
            }}
          >
            <Check className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[#B5B9C3]">
              Preview Inquiry Saved
            </p>
            <h3 className="mt-1 text-xl font-semibold text-[#F2F1EC]">
              Slot request received for {form.gymName}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#B5B9C3]">
              Demo confirmation: this portfolio preview validates locally and
              does not send messages to an external server yet. In a live build,
              this connects straight to your email or WhatsApp.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-2.5 rounded-xl border border-[#26262B] bg-[#0B0B0E] p-4 font-mono text-xs text-[#D4D6DC] sm:grid-cols-2">
              <p className="truncate">Name: {form.name}</p>
              <p className="truncate">Phone: {form.phone}</p>
              <p className="truncate">City: {form.city}</p>
              <p className="truncate">Package: {selectedPackage.label}</p>
              <p className="flex items-center gap-2 truncate sm:col-span-2">
                <span
                  className="inline-block h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: selectedStyle.color }}
                  aria-hidden="true"
                />
                <span>Style: {selectedStyle.label}</span>
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                setForm(INITIAL_STATE);
                setErrors({});
                setSubmitted(false);
              }}
              className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border border-[#32323B] bg-[#18181D] px-6 text-sm font-semibold text-[#F2F1EC] transition-colors hover:border-[#F2F1EC] sm:w-auto"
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
      className="rounded-2xl border border-[#26262E] bg-[#121216] p-5 sm:p-8"
    >
      {/* Tappable style-picker chips */}
      <fieldset className="mb-5">
        <legend className="mb-2.5 font-mono text-[11px] uppercase tracking-widest text-[#B5B9C3]">
          Pick a starting vibe
        </legend>
        <div className="flex flex-wrap gap-2">
          {STYLE_CHIPS.map((chip) => {
            const active = form.style === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setForm({ ...form, style: chip.id })}
                aria-pressed={active}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-full border px-3.5 text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E05A2B] ${
                  active
                    ? "border-[#F2F1EC] bg-[#1E1E25] text-[#F2F1EC]"
                    : "border-[#2A2A32] bg-[#0B0B0E] text-[#B5B9C3] hover:border-[#52525E] hover:text-[#F2F1EC]"
                }`}
              >
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: chip.color }}
                  aria-hidden="true"
                />
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Optional package scope chips */}
      <fieldset className="mb-6">
        <legend className="mb-2.5 font-mono text-[11px] uppercase tracking-widest text-[#B5B9C3]">
          Package scope{" "}
          <span className="normal-case text-[#9CA0AA]">(optional)</span>
        </legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {PACKAGE_CHIPS.map((chip) => {
            const active = form.pkg === chip.id;
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => setForm({ ...form, pkg: chip.id })}
                aria-pressed={active}
                className={`flex min-h-[44px] items-center justify-center rounded-xl border px-3 font-mono text-xs font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E05A2B] ${
                  active
                    ? "border-[#E05A2B] bg-[#E05A2B]/15 text-[#F2F1EC]"
                    : "border-[#2A2A32] bg-[#0B0B0E] text-[#B5B9C3] hover:border-[#52525E] hover:text-[#F2F1EC]"
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#B5B9C3]"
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
            className="min-h-[48px] w-full rounded-xl border border-[#2C2C34] bg-[#09090B] px-3.5 text-base text-[#F2F1EC] placeholder:text-[#6B707B] transition-colors focus:border-[#E05A2B] focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-[#F59E0B]">{errors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-gym"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#B5B9C3]"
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
            className="min-h-[48px] w-full rounded-xl border border-[#2C2C34] bg-[#09090B] px-3.5 text-base text-[#F2F1EC] placeholder:text-[#6B707B] transition-colors focus:border-[#E05A2B] focus:outline-none"
          />
          {errors.gymName && (
            <p className="mt-1.5 text-xs text-[#F59E0B]">{errors.gymName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#B5B9C3]"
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
            className="min-h-[48px] w-full rounded-xl border border-[#2C2C34] bg-[#09090B] px-3.5 text-base text-[#F2F1EC] placeholder:text-[#6B707B] transition-colors focus:border-[#E05A2B] focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1.5 text-xs text-[#F59E0B]">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-city"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#B5B9C3]"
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
            className="min-h-[48px] w-full rounded-xl border border-[#2C2C34] bg-[#09090B] px-3.5 text-base text-[#F2F1EC] placeholder:text-[#6B707B] transition-colors focus:border-[#E05A2B] focus:outline-none"
          />
          {errors.city && (
            <p className="mt-1.5 text-xs text-[#F59E0B]">{errors.city}</p>
          )}
        </div>
      </div>

      <div className="mt-4 sm:mt-5">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-[#B5B9C3]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={3}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us your gym type and what you need (timetable, pricing, day pass booking)."
          className="w-full rounded-xl border border-[#2C2C34] bg-[#09090B] px-3.5 py-3 text-base text-[#F2F1EC] placeholder:text-[#6B707B] transition-colors focus:border-[#E05A2B] focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1.5 text-xs text-[#F59E0B]">{errors.message}</p>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#E05A2B] px-7 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#EB6B3F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E05A2B] sm:w-auto"
        >
          <span>Request my gym site</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <p className="text-center text-xs text-[#9CA0AA] sm:text-right">
          <span className="font-mono text-[#F2F1EC]">
            {selectedStyle.label}
          </span>{" "}
          ·{" "}
          <span className="font-mono text-[#F59E0B]">
            {selectedPackage.label}
          </span>{" "}
          · Demo form only
        </p>
      </div>
    </form>
  );
}
