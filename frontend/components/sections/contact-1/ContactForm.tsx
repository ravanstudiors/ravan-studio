"use client";

import Link from "next/link";
import { useState } from "react";

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

export default function ContactForm() {
    const [busy, setBusy] = useState(false);
    const [feedback, setFeedback] = useState<{ tone: "ok" | "err"; text: string } | null>(null);

    async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setFeedback(null);
        const form = e.currentTarget;
        const fd = new FormData(form);

        const payload = {
            name: String(fd.get("name") || "").trim(),
            email: String(fd.get("email") || "").trim(),
            phone: String(fd.get("phone") || "").trim(),
            subject: String(fd.get("subject") || "").trim(),
            message: String(fd.get("message") || "").trim(),
        };

        if (!payload.name || !payload.email || !payload.subject || !payload.message) {
            setFeedback({ tone: "err", text: "Please fill in name, email, subject, and message." });
            return;
        }

        setBusy(true);
        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify(payload),
            });
            const data = (await res.json()) as { success?: boolean; message?: string };

            if (res.ok && data.success) {
                setFeedback({ tone: "ok", text: data.message || "Thanks — we received your message." });
                form.reset();
            } else {
                setFeedback({
                    tone: "err",
                    text: data.message || "Something went wrong. Please try again or email us directly.",
                });
            }
        } catch {
            setFeedback({ tone: "err", text: "Could not submit. Check your connection and try again." });
        } finally {
            setBusy(false);
        }
    }

    return (
        <form className="sec-4-about-form" onSubmit={onSubmit} noValidate>
            {feedback ? (
                <p
                    className={`mb-4 fz-font-sm ${feedback.tone === "ok" ? "text-success" : "text-danger"}`}
                    role="status"
                    aria-live="polite"
                >
                    {feedback.text}
                </p>
            ) : null}
            <div className="sec-4-about-form__field">
                <input
                    type="text"
                    className="sec-4-about-form__input"
                    name="name"
                    placeholder="Your name *"
                    required
                    autoComplete="name"
                    aria-label="Your name"
                />
            </div>
            <div className="sec-4-about-form__field">
                <input
                    type="email"
                    className="sec-4-about-form__input"
                    name="email"
                    placeholder="Your email *"
                    required
                    autoComplete="email"
                    aria-label="Your email"
                />
            </div>
            <div className="sec-4-about-form__field">
                <input
                    type="tel"
                    className="sec-4-about-form__input"
                    name="phone"
                    placeholder="Your phone *"
                    required
                    autoComplete="tel"
                    aria-label="Your phone"
                />
            </div>
            <div className="sec-4-about-form__field">
                <input
                    type="text"
                    className="sec-4-about-form__input"
                    name="subject"
                    placeholder="Subject *"
                    required
                    autoComplete="off"
                    aria-label="Subject"
                />
            </div>
            <div className="sec-4-about-form__field">
                <textarea
                    className="sec-4-about-form__input sec-4-about-form__textarea"
                    name="message"
                    placeholder="Your message *"
                    rows={5}
                    required
                    aria-label="Your message"
                />
            </div>
            <div className="sec-4-about-form__actions">
                <button type="submit" className="sec-4-about-form__btn at-btn" disabled={busy}>
                    <span>
                        <span className="text-1 text-capitalize">{busy ? "Sending..." : "Send Message"}</span>
                        <span className="text-2 text-capitalize">{busy ? "Sending..." : "Send Message"}</span>
                    </span>
                    <i>
                        {ARROW_SVG}
                        {ARROW_SVG}
                    </i>
                </button>
            </div>
            <p className="sec-4-about-form__disclaimer">
                By submitting, you agree to our{" "}
                <Link href="#" className="sec-4-about-form__link">
                    Terms
                </Link>{" "}
                and{" "}
                <Link href="#" className="sec-4-about-form__link">
                    Privacy Policy
                </Link>
                .
            </p>
        </form>
    );
}
