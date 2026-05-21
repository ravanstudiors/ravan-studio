import Link from "next/link";
import Image from "next/image";

export type PortfolioCard1Tag = {
    label: string;
    href: string;
};

export type PortfolioCard1Props = {
    link: string;
    img: string;
    title: string;
    description?: string;
    tags: PortfolioCard1Tag[];
    /** First CMS tag chip above the intro line */
    badgeLabel?: string;
    /** Text to show below title on hover (introduction field) */
    hoverText?: string;
    classList?: string;
};

export default function PortfolioCard1({
    link,
    img,
    title,
    description,
    tags,
    badgeLabel,
    hoverText,
    classList = "",
}: PortfolioCard1Props) {
    return (
        <div className={`${classList} mg-portfolio-item anim-zoomin-wrap`}>
            <div className="mg-portfolio-thumb anim-zoomin not-hide-cursor">
                <Link href={link} className="mg-portfolio-thumb d-block">
                    <Image
                        src={img}
                        alt={title}
                        width={900}
                        height={700}
                        data-speed=".8"
                        data-delay=".4"
                        data-fade-from="bottom"
                        data-ease="bounce"
                        data-parallax
                        data-parallax-speed="0.45"
                        data-parallax-range="100"
                        className="img-cover"
                    />
                </Link>
                <div className="mg-portfolio-content cs-portfolio-content d-flex flex-column align-items-start justify-content-start">
                    <div className="w-100 portfolio-info">
                        {badgeLabel ? (
                            <span
                                className="d-inline-flex align-items-center justify-content-center rounded-circle bg-neutral-100 text-primary fz-font-label fw-700 mb-15 text-uppercase border border-outline-variant overflow-hidden px-3"
                                style={{
                                    width: "3.75rem",
                                    height: "3.75rem",
                                    letterSpacing: "0.06em",
                                }}
                                title={badgeLabel}
                            >
                                <span className="text-truncate">{badgeLabel.length > 6 ? `${badgeLabel.slice(0, 5)}…` : badgeLabel}</span>
                            </span>
                        ) : null}

                        {/* Title - Always visible */}
                        <h5 className="cs-portfolio-title at-title-anim fix mr-20 mb-2">
                            <Link href={link} className="at-title-text">
                                {title}
                            </Link>
                        </h5>
                        
                        {/* Tags Section - Rendered inline below the Title */}
                        <div className="cs-portfolio-tag mb-2">
                            <ul className="d-flex flex-wrap text-nowrap gap-2 list-unstyled p-0 m-0">
                                {tags.map((tag, i) => (
                                    <li key={i}>
                                        <Link href={tag.href}>{tag.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Introduction / Hover Text */}
                        {hoverText && (
                            <p className="mg-portfolio-desc fz-font-lg neutral-500 hover-description">
                                {hoverText}
                            </p>
                        )}
                    </div>
                </div>
            </div>
            <style jsx>{`
                :global(.mg-portfolio-item) {
                    max-width: 600px;
                    height: 100%;
                }

                :global(.mg-portfolio-thumb) {
                    position: relative;
                    width: 100%;
                    aspect-ratio: 9 / 7;
                    overflow: hidden;
                    display: block !important;
                }

                :global(.mg-portfolio-thumb img) {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                }

                /* Target the wrapper card item to trigger child effects on hover */
                .mg-portfolio-item .hover-description {
                    margin: 0;
                    opacity: 0;
                    max-height: 0;
                    overflow: hidden;
                    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
                }

                /* Reveal introduction smoothly when the user hovers over the entire item container */
                .mg-portfolio-item:hover .hover-description {
                    opacity: 1;
                    max-height: 300px; /* Elevated height to account for longer introduction copy blocks */
                    margin-top: 12px;
                }
            `}</style>
        </div>
    );
}