"use client";

import Image from "next/image";
import OdometerCounter from "@/components/elements/OdometerCounter";
import { useState } from "react";

const PLUS_ICON = (
  <svg
    width="12"
    height="12"
    viewBox="0 0 12 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    <path
      d="M6 1v10M1 6h10"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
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

interface ResourceData {
  slug?: string;
  title: string;
  img: string;
  metricValue: string;
  metricPrefix: string;
  metricLabel: string;
  hasPdf?: boolean;
}

export default function Section17_H1({
  resource,
}: {
  resource?: ResourceData;
}) {
  const resourceData: ResourceData = resource || {
    title: "SEO Audit Template",
    img: "/assets/imgs/pages/img-16.webp",
    metricValue: "85",
    metricPrefix: "+",
    metricLabel: "Efficiency Boost",
    slug: "seo-audit-template",
    hasPdf: false,
  };

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const NAVBAR_HEIGHT = 80;

  const downloadPdf = async () => {
    if (!resourceData.slug) {
      throw new Error("Resource not available for download");
    }

    try {
      const response = await fetch(
        `/api/resources/${encodeURIComponent(resourceData.slug)}/download-pdf`
      );

      if (!response.ok) {
        try {
          const data = await response.json();
          throw new Error(
            data.message || `Download failed (${response.status})`
          );
        } catch {
          throw new Error(`Download failed with status ${response.status}`);
        }
      }

      const blob = await response.blob();

      // Verify we got a PDF
      if (!blob.type.includes("pdf")) {
        throw new Error("Invalid file received. Please try again.");
      }

      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${resourceData.title}.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error("Download error:", error);
      throw error instanceof Error
        ? error
        : new Error("Network error while downloading PDF");
    }
  };

  const handleGetForFree = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !resourceData.slug) {
      setMessage("Please enter a valid email");
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      // Save email first
      const response = await fetch(
        `/api/resources/${encodeURIComponent(
          resourceData.slug
        )}/save-download-email`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      if (!response.ok) {
        try {
          const data = await response.json();
          setMessage(data.message || "Failed to save email");
        } catch {
          setMessage(`Server error (${response.status}). Please try again.`);
        }
        return;
      }

      try {
        const data = await response.json();
        if (!data.success) {
          setMessage(data.message || "Failed to save email");
          return;
        }
      } catch {
        setMessage("Received invalid response from server");
        return;
      }

      // Then download PDF
      await downloadPdf();

      setMessage("✓ Email saved and PDF downloaded!");
      setEmail("");
      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      const errorMsg =
        error instanceof Error
          ? error.message
          : "An error occurred. Please try again.";
      console.error("Error:", error);
      setMessage(errorMsg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="container-2200"
      style={{ paddingTop: `${NAVBAR_HEIGHT}px` }}
    >
      <section className="pt-100 pb-100 transition-colors duration-300 bg-neutral-100 dark:bg-neutral-900 rounded-5 mx-lg-3 mx-2">
        <div className="container px-4 px-lg-5">
          <div className="row g-5 align-items-center">
            {/* LEFT */}
            <div className="col-lg-6 col-12">
              <div className="mb-3">{LOGO_SVG}</div>

              <h1 className="common-black dark:!text-white mb-4 display-1 fw-bold">
                {resourceData.title}
              </h1>

              <p className="fz-font-md fw-500 common-black dark:!text-neutral-300 fs-5 pe-lg-5">
                Download our professional resource. Built for teams looking to
                scale their productivity with technical precision.
              </p>
            </div>

            {/* RIGHT */}
            <div className="col-lg-6 col-12">
              <div className="card_case__studies-list card_case__studies p-3 rounded-4 border bg-white dark:bg-neutral-900 dark:border-neutral-800">
                <div className="card_case__studies-card card_case__studies-card--overlay">
                  <div className="card_case__studies-visual rounded-3 overflow-hidden">
                    <Image
                      src={resourceData.img}
                      alt={resourceData.title}
                      width={600}
                      height={400}
                      className="w-100 h-100 img-cover"
                    />

                    <div className="card_case__studies-metric-overlay">
                      <h4 className="card_case__studies-metric-value mb-0">
                        <OdometerCounter
                          count={Number(resourceData.metricValue)}
                          prefix={resourceData.metricPrefix}
                          suffix="%"
                        />
                      </h4>
                      <span className="card_case__studies-metric-label">
                        {resourceData.metricLabel}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Combined Get For Free Button - Email + Download */}
              <form
                className="d-flex flex-column gap-3 mt-4"
                onSubmit={handleGetForFree}
              >
                <input
                  type="email"
                  className="form-control py-3 px-4 rounded-3 border bg-white dark:bg-neutral-900 dark:border-neutral-700 dark:text-white"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />

                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn py-3 fw-bold rounded-3 text-uppercase w-100 d-flex align-items-center justify-content-center gap-2
                  bg-black text-white dark:bg-white dark:text-black border-0 transition-colors disabled:opacity-50"
                >
                  {isLoading ? "Getting…" : "Get For Free"} {PLUS_ICON}
                </button>

                {message && (
                  <div
                    className={`text-sm text-center p-2 rounded ${
                      message.includes("✓")
                        ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
                    }`}
                  >
                    {message}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
