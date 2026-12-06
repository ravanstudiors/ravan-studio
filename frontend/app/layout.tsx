import React from "react";
import Script from "next/script";
import "@/public/assets/css/vendors/bootstrap.min.css";
import "@/public/assets/css/vendors/swiper-bundle.min.css";
import "@/public/assets/css/vendors/nice-select.css";
import "@/public/assets/css/vendors/magnific-popup.css";
import "@/public/assets/css/vendors/odometer.css";
import "@/public/assets/css/vendors/spacing.css";
import "@/public/assets/css/main.css";

import ScrollToTop from "@/components/ScrollToTop";

import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";

const dmSans = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--at-ff-body",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ravan.studio"),
  title: "Ravan Studio | Web Development & Digital Marketing Studio",
  description: "A web development and digital marketing studio. We provide various services such as custom web development, e-commerce solutions, graphic design, SEO, integration, and more",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        {/* eslint-disable-next-line @next/next/no-css-tags */}
        <link href="/assets/css/vendors/font-awesome-pro.css" rel="stylesheet" />
        <Script src="/scripts/theme-init.js" strategy="beforeInteractive" />
      </head>

      <body className={dmSans.variable}>
        <ScrollToTop />
        <div className="px-blur-bottom"></div>
        {children}
      </body>
    </html>
  );
}
