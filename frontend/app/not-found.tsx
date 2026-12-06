import Link from "next/link";
import RevealText from "@/components/effects/RevealText";
import NotFoundIllustration from "@/components/sections/not-found/NotFoundIllustration";

// 404 page — deliberately standalone, no <Layout>: no site header or footer,
// just the message and a way out, filling the viewport on its own.

const ARROW_UP_LEFT_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13" fill="none">
        <path
            d="M2.00069 3.41421L10.6073 12.0208L12.0215 10.6066L3.41489 2H11.0007V0H0.000694275V11H2.00069V3.41421Z"
            fill="currentColor"
        />
    </svg>
);

export default function NotFound() {
    return (
        <section
            className="sec-1-404 d-flex align-items-center overflow-hidden"
            style={{ minHeight: "100vh" }}
        >
            <div className="container">
                <div className="row justify-content-center text-center">
                    <div className="col-lg-7">
                        <NotFoundIllustration />
                    </div>
                    <div className="col-lg-8 mt-40">
                        <span className="at-btn common-black text-uppercase bg-transparent mb-10 rounded-0 p-0">
                            <span className="text-uppercase">
                                <span className="text-1">404 error</span>
                                <span className="text-2">404 error</span>
                            </span>
                        </span>
                        <h1 className="reveal-text mb-25 fz-ds-1 fw-500 lh-1">
                            <RevealText>Oops! That page can&apos;t be found.</RevealText>
                        </h1>
                        <p className="fw-400 fz-font-xl neutral-500 mb-45 mx-auto" style={{ maxWidth: "34rem" }}>
                            It looks like nothing was found at this location. Let&apos;s get you back
                            somewhere useful.
                        </p>
                        <div className="d-flex flex-wrap align-items-center justify-content-center gap-3">
                            <Link href="/" className="at-btn">
                                <span>
                                    <span className="text-1">Go home</span>
                                    <span className="text-2">Go home</span>
                                </span>
                                <i className="icon-arrow-up-left">
                                    {ARROW_UP_LEFT_SVG}
                                    {ARROW_UP_LEFT_SVG}
                                </i>
                            </Link>
                            <Link href="/contact" className="at-btn at-btn--outline">
                                <span>
                                    <span className="text-1">Contact us</span>
                                    <span className="text-2">Contact us</span>
                                </span>
                                <i className="icon-arrow-up-left">
                                    {ARROW_UP_LEFT_SVG}
                                    {ARROW_UP_LEFT_SVG}
                                </i>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
