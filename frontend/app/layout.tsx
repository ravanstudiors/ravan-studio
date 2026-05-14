import React from "react";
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
  title: "Ravan Studio | Web Development $ Digital Marketing Agency",
  description: "A web Development and digital markerting agency. We provide various services such as custom web development, e-commerce solutions, Graphic Design, SEO, Integration, and more",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          href="/assets/css/vendors/font-awesome-pro.css"
          rel="stylesheet"
        />
        <script src="/scripts/theme-init.js" />
      </head>

      <body className={dmSans.variable}>
        <ScrollToTop />
        <div className="px-blur-bottom"></div>
        {children}
      </body>
    </html>
  );
}
