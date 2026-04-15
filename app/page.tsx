import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/layout/Layout";

export const metadata: Metadata = {
    title: "Ravan Studio | Software Development & Digital Marketing Agency",
    description:
        "Ravan Studio is a software development and digital marketing agency that builds scalable digital products and conversion-driven marketing systems. From custom web applications to data-led SEO strategies, we help businesses grow through technology that flows.",
    openGraph: {
        title: "Ravan Studio - Software & Digital Marketing That Flows",
        description:
            "We build high-performance software and digital marketing systems that scale. Custom development, SEO, paid media, and brand strategy - all in one studio.",
    },
};

const menuItems = [
    { label: "Home", href: "/" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Team", href: "/team" },
    { label: "Services", href: "/services-1" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
];

const services = [
    {
        title: "Custom Software Development",
        body: "We architect and build web applications, mobile apps, APIs, and SaaS platforms tailored to your specific business logic. Our development process is iterative, transparent, and built for scale.",
        cta: "Explore Software Services",
        href: "/services/software-development",
    },
    {
        title: "SEO & Content Strategy",
        body: "We build search visibility through semantic content architecture, technical SEO audits, and entity-based optimization strategies that compound over time.",
        cta: "Explore SEO Services",
        href: "/services/seo-content-strategy",
    },
    {
        title: "Performance Marketing",
        body: "From paid search and social advertising to conversion rate optimization, we run data-driven campaigns that generate measurable ROI - not just impressions.",
        cta: "Explore Marketing Services",
        href: "/services/performance-marketing",
    },
    {
        title: "UI/UX Design & Brand Identity",
        body: "Design is the silent salesperson. We craft intuitive user interfaces and cohesive brand identities that convert visitors into customers and customers into advocates.",
        cta: "Explore Design Services",
        href: "/services/ui-ux-design",
    },
    {
        title: "E-Commerce Development & Optimization",
        body: "We build and optimize e-commerce platforms that are fast, scalable, and conversion-optimized - from Shopify customization to fully custom storefronts.",
        cta: "Explore E-Commerce Services",
        href: "/services/ecommerce",
    },
];

const differentiators = [
    {
        title: "One Studio. Full Spectrum.",
        body: "Software engineering and digital marketing, under one roof. No agency handoffs. No lost context. Just a single team accountable for your entire digital ecosystem.",
    },
    {
        title: "Strategy Before Execution.",
        body: "Every project begins with a strategic audit. We map your competitive landscape, identify semantic gaps, and engineer solutions that compound value over time.",
    },
    {
        title: "Full Transparency. Zero Surprises.",
        body: "Weekly reporting, live dashboards, and a dedicated project lead. You always know where your project stands and what's coming next.",
    },
    {
        title: "We Measure What Matters.",
        body: "Our KPIs are tied to your business objectives - not vanity metrics. Revenue, qualified leads, organic visibility, and conversion rates. That's what we optimize for.",
    },
];

const stats = ["50+ Projects Delivered", "12+ Industries Served", "95% Client Retention", "8 Countries Reached"];

const projects = [
    {
        name: "FlowPay - Payment Platform",
        tag: "FinTech",
        outcome: "Custom payment gateway reducing checkout friction by 40%.",
        href: "/portfolio/flowpay",
    },
    {
        name: "Zara Organics - Brand & SEO",
        tag: "Health & Wellness",
        outcome: "310% organic traffic growth in 6 months through semantic SEO restructuring.",
        href: "/portfolio/zara-organics",
    },
];

const processSteps = [
    {
        title: "01. Discover & Audit",
        body: "We begin every engagement with a discovery session: understanding your business model, auditing your existing digital presence, and identifying the highest-leverage opportunities in your market.",
    },
    {
        title: "02. Strategize & Architect",
        body: "Our strategists and engineers collaborate to define the solution architecture - whether that's a technical roadmap, a content strategy, or a full-funnel marketing plan. Nothing is built without a blueprint.",
    },
    {
        title: "03. Build & Execute",
        body: "Development sprints, content production, campaign launches - executed with precision and communicated transparently. We build in iterations so you can see progress without waiting for a 'big reveal.'",
    },
    {
        title: "04. Measure & Optimize",
        body: "Post-launch, we monitor performance against agreed KPIs. Every data signal informs the next optimization cycle. Growth is not a destination - it's an ongoing process.",
    },
];
export default function Home() {
    return (
        <>
            <Layout>
                <section className="pt-140 pb-80 bg-dark-1 text-white">
                    <div className="container">
                        <div className="d-flex flex-wrap gap-3 justify-content-center justify-content-xl-end mb-60">
                            {menuItems.map((item) => (
                                <Link key={item.label} href={item.href} className="at-btn at-btn-white-border btn-height-50 rounded-2">
                                    {item.label}
                                </Link>
                            ))}
                        </div>
                        <p className="text-uppercase fz-14 fw-600 mb-20">Ravan Studio</p>
                        <h1 className="display-4 fw-700 mb-20">Digital Solutions That Flow.</h1>
                        <p className="fz-20 mb-40 mw-900">
                            Ravan Studio builds custom software and performance marketing systems for brands that demand more than ordinary. We engineer experiences that move.
                        </p>
                        <div className="d-flex flex-wrap gap-3">
                            <Link href="/portfolio" className="at-btn at-btn-primary btn-height-60 rounded-2">
                                See Our Work
                            </Link>
                            <Link href="/contact" className="at-btn at-btn-white-border btn-height-60 rounded-2">
                                Talk to Our Team
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="pt-100 pb-100">
                    <div className="container">
                        <p className="text-uppercase fz-14 fw-600 text-primary mb-12">WHAT WE DO</p>
                        <h2 className="at-section-title mb-20">End-to-End Digital Services, Engineered for Growth.</h2>
                        <p className="mb-50 mw-900">
                            From the first line of code to the last click of a campaign, Ravan Studio operates as a unified digital partner. We do not separate technology from marketing - because your audience does not either.
                        </p>
                        <div className="row g-4">
                            {services.map((service) => (
                                <div key={service.title} className="col-xl-4 col-md-6">
                                    <div className="h-100 p-4 border rounded-3 bg-white">
                                        <h4 className="mb-16">{service.title}</h4>
                                        <p className="mb-20">{service.body}</p>
                                        <Link href={service.href} className="at-btn-link">
                                            {service.cta} <span aria-hidden="true">→</span>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="pt-100 pb-100 bg-dark-1 text-white">
                    <div className="container">
                        <h2 className="at-section-title text-white mb-20">Why Ravan Studio?</h2>
                        <p className="mb-50 mw-900">
                            The word &apos;Ravan&apos; means flowing in Persian - fluid, effortless, and in constant motion. That is exactly how we build: with precision that removes friction, and with strategy that never stops moving forward.
                        </p>
                        <div className="row g-4">
                            {differentiators.map((tile) => (
                                <div key={tile.title} className="col-xl-3 col-md-6">
                                    <div className="h-100 p-4 border border-light-subtle rounded-3">
                                        <h5 className="text-white mb-16">{tile.title}</h5>
                                        <p className="mb-0 text-white-50">{tile.body}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="pt-80 pb-80">
                    <div className="container">
                        <div className="row g-4">
                            {stats.map((stat) => (
                                <div key={stat} className="col-xl-3 col-md-6">
                                    <div className="text-center p-4 border rounded-3">
                                        <h3 className="mb-0">{stat}</h3>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="pt-100 pb-100">
                    <div className="container">
                        <p className="text-uppercase fz-14 fw-600 text-primary mb-12">SELECTED WORK</p>
                        <h2 className="at-section-title mb-20">Projects That Prove the Point.</h2>
                        <p className="mb-50 mw-900">
                            A curated selection of software products, brand platforms, and marketing campaigns we have delivered for clients across industries. Each project is a case study in what happens when technology and strategy move together.
                        </p>
                        <div className="row g-4 mb-40">
                            {projects.map((project) => (
                                <div key={project.name} className="col-xl-6">
                                    <div className="h-100 p-4 border rounded-3 bg-white">
                                        <p className="text-uppercase fz-12 fw-600 mb-8">{project.tag}</p>
                                        <h4 className="mb-12">{project.name}</h4>
                                        <p className="mb-20">{project.outcome}</p>
                                        <Link href={project.href} className="at-btn-link">
                                            View Case Study <span aria-hidden="true">→</span>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <Link href="/portfolio" className="at-btn at-btn-primary btn-height-56 rounded-2">
                            View All Projects
                        </Link>
                    </div>
                </section>

                <section className="pt-100 pb-100 bg-neutral-100">
                    <div className="container">
                        <p className="text-uppercase fz-14 fw-600 text-primary mb-12">HOW WE WORK</p>
                        <h2 className="at-section-title mb-40">A Process Built for Clarity and Speed.</h2>
                        <div className="row g-4">
                            {processSteps.map((step) => (
                                <div key={step.title} className="col-xl-6">
                                    <div className="h-100 p-4 rounded-3 bg-white border">
                                        <h5 className="mb-16">{step.title}</h5>
                                        <p className="mb-0">{step.body}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="pt-100 pb-100">
                    <div className="container">
                        <p className="text-uppercase fz-14 fw-600 text-primary mb-12">WHAT CLIENTS SAY</p>
                        <h2 className="at-section-title mb-40">Results Speak. Clients Confirm.</h2>
                        <div className="p-4 p-md-5 rounded-3 bg-dark-1 text-white">
                            <p className="fz-20 mb-20">
                                &quot;Ravan Studio rebuilt our entire e-commerce platform in 10 weeks. The new system cut our page load time by 60% and increased our conversion rate significantly. Their team was technically excellent and strategically sharp - they think like business partners, not just developers.&quot;
                            </p>
                            <p className="mb-0 text-white-50">- [Client Name], [Title], [Company Name]</p>
                        </div>
                    </div>
                </section>

                <section className="pt-100 pb-100 bg-neutral-100">
                    <div className="container">
                        <p className="text-uppercase fz-14 fw-600 text-primary mb-12">INSIGHTS</p>
                        <h2 className="at-section-title mb-40">Thinking That Moves the Industry Forward.</h2>
                        <div className="row g-4 mb-40">
                            <div className="col-xl-4 col-md-6">
                                <div className="h-100 p-4 rounded-3 bg-white border">
                                    <h5 className="mb-12">What Is Semantic SEO and Why It Changes Everything for Your Business</h5>
                                </div>
                            </div>
                            <div className="col-xl-4 col-md-6">
                                <div className="h-100 p-4 rounded-3 bg-white border">
                                    <h5 className="mb-12">Custom Software vs. Off-the-Shelf: A Decision Framework for Growing Businesses</h5>
                                </div>
                            </div>
                            <div className="col-xl-4 col-md-6">
                                <div className="h-100 p-4 rounded-3 bg-white border">
                                    <h5 className="mb-12">How We Built [Client Name]&apos;s Platform in 10 Weeks: A Technical Case Study</h5>
                                </div>
                            </div>
                        </div>
                        <Link href="/blog" className="at-btn at-btn-primary btn-height-56 rounded-2">
                            Read All Insights
                        </Link>
                    </div>
                </section>

                <section className="pt-100 pb-100">
                    <div className="container">
                        <p className="text-uppercase fz-14 fw-600 text-primary mb-12">WHO WE ARE</p>
                        <h2 className="at-section-title mb-20">A Studio of Builders, Strategists, and Storytellers.</h2>
                        <p className="mb-40 mw-900">
                            Ravan Studio was founded on a single belief: that great software and great marketing are not separate disciplines - they are the same conversation happening at different layers. Our team brings together software engineers, UX designers, content strategists, and performance marketers who think in systems, not silos.
                        </p>
                        <Link href="/about" className="at-btn at-btn-primary btn-height-56 rounded-2">
                            Meet the Team
                        </Link>
                    </div>
                </section>

                <section className="pt-100 pb-100 bg-dark-1 text-white">
                    <div className="container">
                        <h2 className="at-section-title text-white mb-20">Ready to Build Something That Flows?</h2>
                        <p className="mb-40 mw-900">
                            Let&apos;s talk about your next software project or marketing challenge. No pitch decks, no commitment - just a real conversation about what&apos;s possible.
                        </p>
                        <Link href="/contact" className="at-btn at-btn-primary btn-height-60 rounded-2">
                            Start the Conversation
                        </Link>
                    </div>
                </section>
            </Layout>
        </>
    );
}
