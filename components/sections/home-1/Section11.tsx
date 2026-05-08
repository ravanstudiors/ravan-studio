"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import RevealText from "@/components/effects/RevealText";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z" fill="currentColor" />
    </svg>
);

const BTN_CIRCLE_ARROW_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="15" viewBox="0 0 16 15" fill="none">
        <path d="M0.0001297 8.99993L0 3.00407e-05L2 0L2.0001 6.99993L12.1719 7.00003L8.22224 3.05027L9.63644 1.63606L16.0003 8.00003L9.63644 14.364L8.22224 12.9497L12.1719 9.00003L0.0001297 8.99993Z" fill="currentColor" />
    </svg>
);

const FAQ_ITEMS = [
    {
        id: "collapseOne",
        num: "1",
        question: "What web development services does Ravan Studio offer?",
        answer: "We offer full-stack web development, company websites, portfolio websites, custom web applications, backend and API development, admin dashboards, and authentication systems. Every build is mobile-first, performance-optimised, and SEO-ready from day one.",
    },
    {
        id: "collapseTwo",
        num: "2",
        question: "Does Ravan Studio do WooCommerce development?",
        answer: "Yes. Our E-Commerce Solutions service includes dedicated WooCommerce development — from store setup and product catalogue architecture to payment gateway integration and checkout optimisation.",
    },
    {
        id: "collapseThree",
        num: "3",
        question: "Can Ravan Studio build a custom WordPress plugin?",
        answer: "Yes. Under WordPress Solutions we build both full WordPress websites and custom WordPress plugins for functionality that no off-the-shelf plugin can provide.",
    },
    {
        id: "collapseFour",
        num: "4",
        question: "Does Ravan Studio integrate AI chatbots?",
        answer: "Yes. AI chatbot integration is part of our Website Enhancements & Integrations service, alongside website automation workflows and email platform integrations.",
    },
    {
        id: "collapseFive",
        num: "5",
        question: "What does the graphic design service cover?",
        answer: "Our graphic design service covers UI/UX design, web graphics, logo design, complete brand identity systems, social media graphics, and marketing and promotional design — all built as one coherent visual system.",
    },
    {
        id: "collapseSix",
        num: "6",
        question: "Does Ravan Studio provide SEO services?",
        answer: "Yes. Our SEO & Optimization service builds organic visibility through semantic content architecture, technical SEO, and entity-based optimization. We use the Holistic SEO framework to build rankings that compound over time.",
    },
    {
        id: "collapseSeven",
        num: "7",
        question: "Does Ravan Studio work on projects of all sizes?",
        answer: "Yes. We work with early-stage startups building their first web product and with established businesses scaling their digital presence. Every engagement — regardless of size — starts with a structured discovery session.",
    },
];

export default function Section11({ classList = "" }: { classList?: string }) {
    const [activeFaq, setActiveFaq] = useState("collapseOne");

    const toggleFaq = (id: string) => {
        setActiveFaq((current) => (current === id ? "" : id));
    };
    return (
        <div className={`alt-faq-area pt-145 pb-80 ${classList || ""}`}>
            <div className="container">
                <div className="row">
                    <div className="col-lg-5 order-2 order-lg-1">
                        <div className="alt-faq-title-wrap mb-40">
                            <div className="rounded-4 overflow-hidden anim-zoomin faq-img-wrap">
                                <Image
                                    // src="/assets/imgs/pages/servicespage/img-21-2.png"
                                    src="/assets/imgs/pages/servicespage/img-21-3.png"
                                    // src="/assets/imgs/pages/servicespage/img-21-4.png"
                                    width={600}
                                    height={700}
                                    className="w-100"
                                    alt="orisa"
                                />

                            </div>
                            <h6 className="mb-15 pt-50">Still no luck? We can help!</h6>
                            <p className="at-faq-dec mb-35">Let us Know how we can assist</p>
                            <div
                                className="at-btn-group at_fade_anim"
                                data-delay=".4"
                                data-fade-from="bottom"
                                data-ease="bounce"
                            >
                                <Link className="at-btn-circle" href="/faqs">
                                    {BTN_CIRCLE_ARROW_SVG}
                                </Link>
                                <Link className="at-btn z-index-1" href="/faqs">
                                    Contact Us
                                </Link>
                                <Link className="at-btn-circle" href="/faqs">
                                    {BTN_CIRCLE_ARROW_SVG}
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-7 order-1 order-lg-2">
                        <div className="at-faq ml-115">
                            <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                                <span className="text-uppercase">
                                    <span className="text-1">FAQ</span>
                                    <span className="text-2">FAQ</span>
                                </span>
                                <i>
                                    {ARROW_SVG}
                                    {ARROW_SVG}
                                </i>
                            </span>
                            <h3 className="at-section-title reveal-text">
                                <RevealText>
                                    Frequently Asked Questions
                                </RevealText>
                            </h3>
                            <div className="accordion pt-80" id="accordionExample">
                                {FAQ_ITEMS.map((item) => (
                                    <div key={item.id} className="at-faq-item scroll-move-up rounded-4">
                                        <div className="at-faq-header d-flex gap-2">
                                            <div className="box-number">
                                                <span className="at-faq-number">{item.num}</span>
                                            </div>
                                            <button
                                                className={`at-faq-button${activeFaq === item.id ? "" : " collapsed"}`}
                                                type="button"
                                                aria-expanded={activeFaq === item.id}
                                                aria-controls={item.id}
                                                onClick={() => toggleFaq(item.id)}
                                            >
                                                {item.question}
                                            </button>
                                        </div>
                                        <div
                                            id={item.id}
                                            className={`at-faq-collapse collapse${activeFaq === item.id ? " show" : ""}`}
                                        >
                                            <div className="at-faq-body">
                                                <p>{item.answer}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
