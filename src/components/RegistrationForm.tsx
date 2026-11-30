"use client";

import { useState, type FormEvent } from "react";
import { useLearnerState } from "@/app/LearnerProvider";
import type { Learner } from "@/lib/learner";

export default function RegistrationForm() {
  const { learners, addLearner } = useLearnerState();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState({
    name: "",
    phone: "",
  });
  const [successMessage, setSuccessMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const nextErrors = {
      name: /^[\p{L} ]{2,}$/u.test(trimmedName)
        ? ""
        : "Enter a name (letters only, at least 2).",
      phone: /^\d{11}$/.test(trimmedPhone)
        ? ""
        : "Enter an 11-digit phone number."
    };

    setErrors(nextErrors);
    setSuccessMessage("");

    if (nextErrors.name || nextErrors.phone) {
      return;
    }

    let highestLearnerId = 0;

    for (const learner of learners) {
      if (learner.id > highestLearnerId) {
        highestLearnerId = learner.id;
      }
    }

    const newLearner: Learner = {
      id: highestLearnerId + 1,
      name: trimmedName,
      phone: trimmedPhone,
      days: [],
    };

    addLearner(newLearner);
    setName("");
    setPhone("");
    setSuccessMessage("Learner registered successfully.");
  }

  return (
    <section aria-labelledby="registration-heading">
      <h2
        id="registration-heading"
        className="mb-4 text-xl font-semibold text-foreground"
      >
        Registration
      </h2>
      <form
        noValidate
        onSubmit={handleSubmit}
        className="max-w-xl space-y-4 rounded-lg border border-border bg-surface p-4"
      >
        <div>
          <label
            htmlFor="learner-name"
            className="mb-1 block text-sm font-medium text-foreground"
          >
            Name
          </label>
          <input
            id="learner-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "learner-name-error" : undefined}
            className="w-full rounded-md border border-border bg-field px-3 py-2 text-foreground"
          />
          {errors.name ? (
            <p id="learner-name-error" className="mt-1 text-sm text-danger">
              {errors.name}
            </p>
          ) : null}
        </div>
        <div>
          <label
            htmlFor="learner-phone"
            className="mb-1 block text-sm font-medium text-foreground"
          >
            Phone
          </label>
          <input
            id="learner-phone"
            type="text"
            inputMode="numeric"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "learner-phone-error" : undefined}
            className="w-full rounded-md border border-border bg-field px-3 py-2 text-foreground"
          />
          {errors.phone ? (
            <p id="learner-phone-error" className="mt-1 text-sm text-danger">
              {errors.phone}
            </p>
          ) : null}
        </div>
        
        <button
          type="submit"
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-foreground hover:brightness-110"
        >
          Register learner
        </button>
        {successMessage ? (
          <p role="status" className="text-sm text-success">
            {successMessage}
          </p>
        ) : null}
      </form>
    </section>
  );
}
