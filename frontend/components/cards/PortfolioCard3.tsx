import Image from "next/image";
import Link from "next/link";
import OdometerCounter from "@/components/elements/OdometerCounter";

const PLUS_ICON = (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
);

export type PortfolioCard3Props = {
    classList?: string;
    category?: string;
    link: string;
    img: string;
    title: string;
    metricPrefix: string;
    metricValue: string;
    metricLabel: string;
    /** When set (e.g. category name), replaces the numeric odometer in the overlay. */
    metricHeadline?: string;
    /** Displayed after the animated number (defaults to "%" for legacy case-study cards). */
    metricSuffix?: string;
    /** Footer CTA label (defaults to “View case”). */
    footerLinkLabel?: string;
    tags: string[];
};

export default function PortfolioCard3({
    classList = "",
    category = "",
    link,
    img,
    title,
    metricPrefix,
    metricValue,
    metricLabel,
    metricHeadline,
    metricSuffix = "%",
    footerLinkLabel = "View case",
    tags,
}: PortfolioCard3Props) {
    return (
        <div
            className={`card_case__studies-list card_case__studies card_case__studies-list--row ${classList}`.trim()}
            data-category={category || undefined}
        >
            <div className="card_case__studies-card card_case__studies-card--overlay">
                <div className="card_case__studies-visual">
                    <Link href={link}>
                        <Image
                            src={img}
                            alt={title}
                            width={600}
                            height={400}
                            className="w-100 h-100 img-cover"

                        />
                    </Link>
                    <div className="card_case__studies-metric-overlay">
                        <h4 className="card_case__studies-metric-value mb-0">
                            {metricHeadline?.trim() ? (
                                <span className="d-inline-block fw-bold lh-sm text-white" style={{ fontSize: "clamp(1.25rem, 3vw, 2rem)" }}>
                                    {metricHeadline.trim()}
                                </span>
                            ) : (
                                <OdometerCounter count={Number(metricValue) || 0} prefix={metricPrefix} suffix={metricSuffix} />
                            )}
                        </h4>
                        <span className="card_case__studies-metric-label">{metricLabel}</span>
                    </div>
                    <div className="card_case__studies-tags-overlay">
                        {tags.map((tag) => (
                            <Link key={tag} href="#" className="card_case__studies-tag">
                                {tag}
                            </Link>
                        ))}
                    </div>
                </div>
                <div className="card_case__studies-footer mt-10">
                    <h5 className="card_case__studies-footer-title">
                        <Link href={link}>{title}</Link>
                    </h5>
                    <Link href={link} className="card_case__studies-link text-white">
                        <span className="text-white text-nowrap">{footerLinkLabel}</span>
                        {PLUS_ICON}
                    </Link>
                </div>
            </div>
            <style jsx>{`
                :global(.card_case__studies-visual) {
                    position: relative;
                    width: 100%;
                    aspect-ratio: 3 / 2;
                    overflow: hidden;
                    display: block;
                }

                :global(.card_case__studies-visual img) {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }
            `}</style>
        </div>
    );
}
