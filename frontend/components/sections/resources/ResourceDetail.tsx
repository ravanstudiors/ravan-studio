"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useState } from "react";
import type { PublishedResourceDetail } from "@/lib/resourcesApi";

const PLUS_ICON = (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

const LOGO_SVG = (
    <svg
        className="common-black dark:!text-white"
        xmlns="http://www.w3.org/2000/svg"
        width="40"
        height="40"
        viewBox="0 0 40 40"
        fill="none"
        aria-hidden
    >
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M30 20H20V30L20 40H10L0 30L10 20H0V0H10L20 10V1.90735e-06L30 0L40 10L30 20ZM20 10V20H10L20 10Z"
            fill="currentColor"
        />
        <path d="M30 20H40V40H30L20 30L30 20Z" fill="currentColor" />
    </svg>
);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Props = { resource: PublishedResourceDetail };

/** Hero layout aligned with `PortfolioCard3`. Email + CTA match [resources-detail-pages](https://ravan-studio.vercel.app/resources-detail-pages); “+” rotates on hover like the resource list footer link. */
export default function ResourceDetailMarketing({ resource }: Props) {
    const NAVBAR_HEIGHT = 80;
    const [email, setEmail] = useState("");
    const [submitting, setSubmitting] = useState(false);
    const [formMessage, setFormMessage] = useState<{ kind: "success" | "error"; text: string } | null>(null);

    const categoryLabel = resource.category?.trim() || "General";
    const assetTypeLabel = resource.assetType?.replace(/_/g, " ") || "Guide";
    const displayTags = (resource.tags?.length ? resource.tags : ["Resource"]).slice(0, 8);

    async function downloadPdf() {
        try {
            const response = await fetch(`/api/resources/${encodeURIComponent(resource.slug)}/download-pdf`);
            
            if (!response.ok) {
                try {
                    const data = await response.json();
                    throw new Error(data.message || `Download failed (${response.status})`);
                } catch {
                    throw new Error(`Download failed with status ${response.status}`);
                }
            }

            const blob = await response.blob();
            
            // Verify we got a PDF
            if (!blob.type.includes('pdf')) {
                throw new Error("Invalid file received. Please try again.");
            }

            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `${resource.title}.pdf`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        } catch (error) {
            console.error("Download error:", error);
            throw error instanceof Error ? error : new Error("Network error while downloading PDF");
        }
    }

    async function handleGetForFree(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const trimmed = email.trim().toLowerCase();
        if (!EMAIL_RE.test(trimmed)) {
            setFormMessage({ kind: "error", text: "Please enter a valid email address." });
            return;
        }
        setSubmitting(true);
        setFormMessage(null);
        try {
            // Save email first
            const res = await fetch(`/api/resources/${encodeURIComponent(resource.slug)}/save-download-email`, {
                method: "POST",
                headers: { Accept: "application/json", "Content-Type": "application/json" },
                body: JSON.stringify({ email: trimmed }),
            });

            if (!res.ok) {
                try {
                    const data = await res.json();
                    setFormMessage({
                        kind: "error",
                        text: data.message || "Could not complete the request. Please try again.",
                    });
                } catch {
                    setFormMessage({
                        kind: "error",
                        text: `Server error (${res.status}). Please try again.`,
                    });
                }
                return;
            }

            try {
                const data = await res.json();
                if (!data.success) {
                    setFormMessage({
                        kind: "error",
                        text: data.message || "Could not complete the request. Please try again.",
                    });
                    return;
                }
            } catch {
                setFormMessage({
                    kind: "error",
                    text: "Received an invalid response from the server.",
                });
                return;
            }

            // Then download PDF
            await downloadPdf();
            
            setFormMessage({ kind: "success", text: "Email saved and PDF downloaded!" });
            setEmail("");
        } catch (error) {
            const errorMsg = error instanceof Error ? error.message : "An error occurred. Please try again.";
            setFormMessage({
                kind: "error",
                text: errorMsg,
            });
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="container-2200" style={{ paddingTop: `${NAVBAR_HEIGHT}px` }}>
            <section className="pt-100 pb-100 transition-colors duration-300 bg-neutral-100 dark:bg-neutral-900 rounded-5 mx-lg-3 mx-2 resource-detail-mkt">
                <div className="container px-4 px-lg-5">
                    <nav className="mb-4 fz-font-sm neutral-600" aria-label="Breadcrumb">
                        <Link href="/resources" className="neutral-900 fw-600">
                            Resources
                        </Link>
                        <span className="mx-2">/</span>
                        <span className="neutral-500">{resource.title}</span>
                    </nav>

                    <div className="row g-5 align-items-center">
                        <div className="col-lg-6 col-12">
                            <div className="mb-3">{LOGO_SVG}</div>
                            <h1 className="common-black dark:!text-white mb-4 display-1 fw-bold">{resource.title}</h1>
                            <p className="fz-font-md fw-500 common-black dark:!text-neutral-300 fs-5 pe-lg-5">{resource.excerpt}</p>

                            <div className="d-lg-none mt-4">
                                <p className="text-uppercase fz-font-xs fw-bold neutral-500 mb-1">Category</p>
                                <p className="fw-bold fs-5 common-black dark:!text-white mb-3">{categoryLabel}</p>
                                <p className="text-uppercase fz-font-xs fw-bold neutral-500 mb-1">Type</p>
                                <p className="fw-600 common-black dark:!text-white mb-3">{assetTypeLabel}</p>
                                <div className="d-flex flex-wrap gap-2">
                                    {displayTags.map((t, i) => (
                                        <span key={`${t}-${i}`} className="badge rounded-pill border neutral-700 text-uppercase fz-font-xs">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-6 col-12">
                            <div className="card_case__studies-list card_case__studies p-3 rounded-4 border bg-white dark:bg-neutral-900 dark:border-neutral-800">
                                <div className="card_case__studies-card card_case__studies-card--overlay">
                                    <div className="card_case__studies-visual rounded-3 overflow-hidden">
                                        <Image
                                            src={resource.coverImageUrl}
                                            alt={resource.title}
                                            width={600}
                                            height={400}
                                            className="w-100 h-100 img-cover"
                                            priority
                                        />
                                        <div className="card_case__studies-metric-overlay">
                                            <h4 className="card_case__studies-metric-value mb-0">
                                                <span
                                                    className="d-inline-block fw-bold lh-sm text-white"
                                                    style={{ fontSize: "clamp(1.25rem, 3vw, 2rem)" }}
                                                >
                                                    {categoryLabel}
                                                </span>
                                            </h4>
                                            <span className="card_case__studies-metric-label">{assetTypeLabel}</span>
                                        </div>
                                        <div className="card_case__studies-tags-overlay" aria-label="Tags">
                                            {displayTags.map((tag, i) => (
                                                <span key={`${tag}-${i}`} className="card_case__studies-tag">
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Combined Get For Free Button - Email + Download */}
                            <form className="d-flex flex-column gap-3 mt-4" onSubmit={handleGetForFree}>
                                <label htmlFor="resource-download-email" className="visually-hidden">
                                    Enter Your Email
                                </label>
                                <input
                                    id="resource-download-email"
                                    type="email"
                                    name="email"
                                    autoComplete="email"
                                    value={email}
                                    onChange={(ev) => setEmail(ev.target.value)}
                                    disabled={submitting}
                                    className="form-control py-3 px-4 rounded-3 border bg-white dark:bg-neutral-900 dark:border-neutral-700 dark:text-white"
                                    placeholder="Enter Your Email"
                                    required
                                    inputMode="email"
                                />

                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="resource-detail-free-btn btn py-3 fw-bold rounded-3 text-uppercase w-100 d-flex align-items-center justify-content-center gap-2 bg-black text-white dark:bg-white dark:text-black border-0 transition-colors text-decoration-none"
                                >
                                    {submitting ? "Getting…" : "Get For Free"}
                                    {!submitting ? PLUS_ICON : null}
                                </button>

                                {formMessage ? (
                                    <p
                                        className={`text-center fz-font-sm mb-0 ${formMessage.kind === "success" ? "text-success" : "text-danger"}`}
                                        role="status"
                                    >
                                        {formMessage.text}
                                    </p>
                                ) : null}

                                <p className="text-center fz-font-xs neutral-500 mb-0">
                                    Need help?{" "}
                                    <Link href="/contact-1" className="neutral-900 fw-semibold">
                                        Contact us
                                    </Link>
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
