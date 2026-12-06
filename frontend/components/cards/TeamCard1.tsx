import Link from "next/link";
import Image from "next/image";
import { MdOutlineEmail, MdOutlineWorkOutline } from "react-icons/md";

const LINKEDIN_ICON = (
  <svg
    aria-hidden="true"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M6.94 8.98H3.73V20H6.94V8.98Z" fill="currentColor" />
    <path
      d="M5.33 7.47C6.36 7.47 7.19 6.63 7.19 5.61C7.19 4.58 6.36 3.75 5.33 3.75C4.31 3.75 3.47 4.58 3.47 5.61C3.47 6.63 4.31 7.47 5.33 7.47Z"
      fill="currentColor"
    />
    <path
      d="M12.14 14.2C12.14 12.64 12.86 11.71 14.22 11.71C15.47 11.71 16.07 12.59 16.07 14.2V20H19.27V13.01C19.27 10.04 17.59 8.62 15.25 8.62C13.38 8.62 12.55 9.65 12.14 10.36V8.98H9.06V20H12.14V14.2Z"
      fill="currentColor"
    />
  </svg>
);

export type TeamCard1Props = {
  linkPost: string;
  img: string;
  name: string;
  position: string;
  linkedin?: string;
  email?: string;
  /** Path to the member's personal portfolio (e.g. "/freshta-nazari"). */
  portfolio?: string;
  classList?: string;
};

export default function TeamCard1({
  linkPost,
  img,
  name,
  position,
  linkedin = "",
  email = "",
  portfolio = "",
  classList = "",
}: TeamCard1Props) {
  const linkedinHref = /^https:\/\/(www\.)?linkedin\.com\/in\/[^/]+\/?$/i.test(
    linkedin.trim()
  )
    ? linkedin.trim()
    : "";
  const emailHref = email.trim() ? `mailto:${email.trim()}` : "";

  return (
    <div className={[classList, "changeless"].filter(Boolean).join(" ")}>
      <div className="team-card">
        <div className="team-card-image">
          <div className="anim-zoomin">
            <Image
              src={img}
              alt={name}
              className="img-cover"
              width={450}
              height={550}
            />
          </div>
        </div>

        <div className="team-card-content">
          <Link href={linkPost} className="team-card-name">
            <h6 className="fz-font-2xl">{name}</h6>
          </Link>
          <p className="team-card-position fz-font-sm m-0 common-white">
            {position}
          </p>
          <div className="team-card-actions mt-4">
            {linkedinHref ? (
              <a
                href={linkedinHref}
                className="team-card-social"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} on LinkedIn`}
                title={`${name} on LinkedIn`}
              >
                {LINKEDIN_ICON}
              </a>
            ) : null}
            {portfolio ? (
              /* plain <a>: the portfolio is a separate static site, not a Next route */
              <a
                href={portfolio}
                className="team-card-social"
                aria-label={`${name}'s portfolio`}
                title={`${name}'s portfolio`}
              >
                <MdOutlineWorkOutline aria-hidden="true" />
              </a>
            ) : null}
            {emailHref ? (
              <a
                href={emailHref}
                className="team-card-social"
                aria-label={`Email ${name}`}
                title={`Email ${name}`}
              >
                <MdOutlineEmail aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </div>

      <style>{`
                .team-card-actions {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.6rem;
                }

                .team-card-social {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 3rem;
                    height: 3rem;
                    border-radius: 999px;
                    border: 1px solid rgba(255,255,255,0.22);
                    color: rgba(255,255,255,0.95);
                    background: rgba(0,0,0,0.95);
                    text-decoration: none;
                    transition: background 0.25s ease, transform 0.25s ease, border-color 0.25s ease, color 0.25s ease;
                }

                .team-card-social svg {
                    width: 1.25rem;
                    height: 1.25rem;
                }

                .team-card-social:hover,
                .team-card-social:focus,
                .team-card-social:active {
                    background: rgba(0,0,0,1);
                    color: rgba(255,255,255,1);
                    transform: translateY(-1px);
                    outline: none;
                }

                .dark .team-card-social,
                [data-bs-theme="dark"] .team-card-social {
                    background: rgba(0,0,0,0.95);
                    border-color: rgba(255,255,255,0.28);
                    color: rgba(255,255,255,0.95);
                }

                .dark .team-card-social:hover,
                [data-bs-theme="dark"] .team-card-social:hover,
                .dark .team-card-social:active,
                [data-bs-theme="dark"] .team-card-social:active,
                .dark .team-card-social:focus,
                [data-bs-theme="dark"] .team-card-social:focus {
                    color: rgba(255,255,255,1);
                }
            `}</style>
    </div>
  );
}
