import Link from "next/link";
import Image from "next/image";

const ARROW_ICON_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 10 10" fill="none">
        <path d="M7.85986 2.43872L1.7123 8.58629L0.702148 7.57614L6.84971 1.42857H1.43131V0H9.28843V7.85714H7.85986V2.43872Z" fill="currentColor" />
    </svg>
);

export type TeamCard1Props = {
    linkPost: string;
    img: string;
    name: string;
    position: string;
    linkedin?: string;
    classList?: string;
};

export default function TeamCard1({ linkPost, img, name, position, linkedin = "", classList = "" }: TeamCard1Props) {
    return (
        <div className={[classList, "changeless"].filter(Boolean).join(" ")}>
            <div className="team-card">
                <div className="team-card-image">
                    <div className="anim-zoomin">
                        <Image src={img} alt={name} className="img-cover" width={450} height={550} />
                    </div>
                </div>
                <Link href={linkPost} className="team-card-icon">
                    {ARROW_ICON_SVG}
                </Link>
                <div className="team-card-content">
                    <Link href={linkPost} className="team-card-name">
                        <h6 className="fz-font-2xl">{name}</h6>
                    </Link>
                    <p className="team-card-position fz-font-sm m-0 common-white">{position}</p>
                    <Link
                        href={linkedin || "#"}
                        className="team-card-link mt-4"
                        target={linkedin ? "_blank" : undefined}
                        rel={linkedin ? "noopener noreferrer" : undefined}
                    >
                        LinkedIn
                    </Link>
                </div>
            </div>

            <style>{`
                .team-card-link {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    margin-top: 1.25rem;
                    padding: 0.8rem 1.4rem;
                    border-radius: 999px;
                    border: 1px solid rgba(255,255,255,0.22);
                    color: rgba(255,255,255,0.95);
                    background: rgba(0,0,0,0.95);
                    text-decoration: none;
                    transition: background 0.25s ease, transform 0.25s ease, border-color 0.25s ease, color 0.25s ease;
                }

                .team-card-link:hover,
                .team-card-link:focus,
                .team-card-link:active {
                    background: rgba(0,0,0,1);
                    color: rgba(255,255,255,1);
                    transform: translateY(-1px);
                    outline: none;
                }

                .dark .team-card-link,
                [data-bs-theme="dark"] .team-card-link {
                    background: rgba(0,0,0,0.95);
                    border-color: rgba(255,255,255,0.28);
                    color: rgba(255,255,255,0.95);
                }

                .dark .team-card-link:hover,
                [data-bs-theme="dark"] .team-card-link:hover,
                .dark .team-card-link:active,
                [data-bs-theme="dark"] .team-card-link:active,
                .dark .team-card-link:focus,
                [data-bs-theme="dark"] .team-card-link:focus {
                    color: rgba(255,255,255,1);
                }
            `}</style>
        </div>
    );
}
