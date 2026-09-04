"use client";

import { useState } from "react";
import { ChevronLeft, ChevronDown, HelpCircle, Infinity as InfinityIcon } from "lucide-react";
import { useRouter } from "next/navigation";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function FieldLabel({ children, htmlFor }: { children: React.ReactNode; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-semibold text-auth-foreground">
      {children}
    </label>
  );
}

function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="w-full rounded-xl border border-auth-border bg-auth-input px-4 py-3 text-sm text-auth-foreground placeholder:text-auth-muted outline-none transition-colors focus:border-auth-muted focus:bg-auth-input-focus"
    />
  );
}

function SelectField({
  label,
  value,
  onChange,
  children,
  ariaLabel,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  children: React.ReactNode;
  ariaLabel: string;
}) {
  return (
    <div className="relative">
      <select
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full appearance-none rounded-xl border border-auth-border bg-auth-input px-4 py-3 pr-10 text-sm text-auth-foreground outline-none transition-colors focus:border-auth-muted [&:not(:valid)]:text-auth-muted"
        required
      >
        <option value="" disabled hidden>
          {label}
        </option>
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-auth-muted" />
    </div>
  );
}

const RegistrationComponent = () => {
  const [month, setMonth] = useState("");
  const [day, setDay] = useState("");
  const [year, setYear] = useState("");
  const router = useRouter();

  const daysInMonth =
    month && year
      ? new Date(Number(year), MONTHS.indexOf(month) + 1, 0).getDate()
      : 31;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: Handle form submission logic here
  };

  return (
    <div className="min-h-screen bg-auth-background font-sans">
      <main className="mx-auto flex w-full max-w-md flex-col px-6 pb-16 pt-10">
        <button
          type="button"
          aria-label="Go back"
          className="self-start text-auth-foreground transition-opacity hover:opacity-70"
        >
          <ChevronLeft onClick={() => router.back()} className="h-6 w-6" />
        </button>

        <div className="mt-6 flex items-center gap-1.5 text-auth-foreground">
          <InfinityIcon className="h-4 w-4" strokeWidth={2.5} />
          <span className="text-sm font-semibold tracking-tight">Meta</span>
        </div>

        <h1 className="mt-4 text-xl font-bold text-auth-foreground">
          Get started on Instagram
        </h1>
        <p className="mt-1 text-sm text-auth-muted">
          Sign up to see photos and videos from your friends.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <FieldLabel htmlFor="contact">Mobile number or email</FieldLabel>
            <TextInput id="contact" name="contact" placeholder="Mobile number or email" autoComplete="email" />
            <p className="text-xs leading-relaxed text-auth-muted">
              You may receive notifications from us.{" "}
              <a href="#" className="text-auth-link hover:underline">
                Learn why we ask for your contact information
              </a>
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <TextInput id="password" name="password" type="password" placeholder="Password" autoComplete="new-password" />
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-1.5">
              <FieldLabel>Birthday</FieldLabel>
              <HelpCircle className="h-3.5 w-3.5 text-auth-muted" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <SelectField label="Month" ariaLabel="Birth month" value={month} onChange={setMonth}>
                {MONTHS.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </SelectField>
              <SelectField label="Day" ariaLabel="Birth day" value={day} onChange={setDay}>
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((d) => (
                  <option key={d} value={String(d)}>
                    {d}
                  </option>
                ))}
              </SelectField>
              <SelectField label="Year" ariaLabel="Birth year" value={year} onChange={setYear}>
                {Array.from({ length: 120 }, (_, i) => new Date().getFullYear() - i).map((y) => (
                  <option key={y} value={String(y)}>
                    {y}
                  </option>
                ))}
              </SelectField>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <FieldLabel htmlFor="name">Name</FieldLabel>
            <TextInput id="name" name="name" placeholder="Full name" autoComplete="name" />
          </div>

          <div className="flex flex-col gap-2">
            <FieldLabel htmlFor="username">Username</FieldLabel>
            <TextInput id="username" name="username" placeholder="Username" autoComplete="username" />
          </div>

          <div className="mt-2 flex flex-col gap-3 text-xs leading-relaxed text-auth-muted">
            <p>
              People who use our service may have uploaded your contact
              information to Instagram.{" "}
              <a href="#" className="text-auth-link hover:underline">
                Learn more
              </a>
              .
            </p>
            <p>
              By tapping Submit, you agree to create an account and to
              Instagram&apos;s{" "}
              <a href="#" className="text-auth-link hover:underline">Terms</a>,{" "}
              <a href="#" className="text-auth-link hover:underline">Privacy Policy</a>{" "}
              and{" "}
              <a href="#" className="text-auth-link hover:underline">Cookies Policy</a>.
            </p>
            <p>
              The{" "}
              <a href="#" className="text-auth-link hover:underline">Privacy Policy</a>{" "}
              describes the ways we can use the information we collect when you
              create an account. For example, we use this information to provide,
              personalize and improve our products, including ads.
            </p>
          </div>

          <div className="mt-3 flex flex-col gap-3">
            <button
              type="submit"
              className="w-full rounded-full bg-auth-primary py-3 text-sm font-semibold text-auth-primary-foreground transition-opacity hover:opacity-90 active:opacity-80"
            >
              Submit
            </button>
            <a
              href="/login"
              className="w-full rounded-full bg-auth-secondary py-3 text-center text-sm font-semibold text-auth-foreground transition-opacity hover:opacity-90"
            >
              I already have an account
            </a>
          </div>
        </form>
      </main>
    </div>
  );
}

export default RegistrationComponent;