import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Layout from "@/components/layout/Layout";
import { getTeamMemberBySlug, TEAM_MEMBERS } from "@/lib/teamMembers";

type TeamMemberPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return TEAM_MEMBERS.map((member) => ({ slug: member.slug }));
}

export async function generateMetadata({ params }: TeamMemberPageProps) {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);

  if (!member) {
    return {};
  }

  return {
    title: `${member.name} | ${member.position} | Ravan Studio`,
    description: member.bio,
    alternates: {
      canonical: `/team/${member.slug}`,
    },
  };
}

export default async function TeamMemberPage({ params }: TeamMemberPageProps) {
  const { slug } = await params;
  const member = getTeamMemberBySlug(slug);

  if (!member) {
    notFound();
  }

  return (
    <Layout headerStyle={2} footerStyle={2}>
      <main className="bg-neutral-0" style={{ minHeight: "100vh" }}>
        <section className="pt-150 pb-120">
          <div className="container">
            <div className="row align-items-center g-5">
              <div className="col-lg-5">
                <div
                  style={{
                    overflow: "hidden",
                    borderRadius: 10,
                    background: "var(--at-neutral-50)",
                  }}
                >
                  <Image
                    src={member.img}
                    alt={member.name}
                    width={720}
                    height={880}
                    priority
                    style={{ display: "block", width: "100%", height: "auto" }}
                  />
                </div>
              </div>
              <div className="col-lg-6 ms-lg-auto">
                <span className="fz-font-label text-uppercase neutral-500">
                  Ravan Studio Team
                </span>
                <h1 className="fz-ds-1 lh-1 fw-500 mt-20 mb-20 neutral-900">
                  {member.name}
                </h1>
                <p className="fz-font-2xl fw-500 neutral-900 mb-30">
                  {member.position}
                </p>
                <p className="fz-font-xl neutral-900 mb-20">{member.bio}</p>
                {member.about.map((para) => (
                  <p key={para.slice(0, 24)} className="fz-font-lg neutral-500 mb-20">
                    {para}
                  </p>
                ))}
                <div className="mb-40" />

                <div className="d-flex flex-wrap gap-3">
                  {member.portfolio ? (
                    <a
                      href={member.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="d-inline-flex align-items-center justify-content-center fw-bold text-decoration-none"
                      style={{
                        minHeight: 48,
                        borderRadius: 999,
                        background: "var(--at-neutral-900)",
                        color: "var(--at-neutral-0)",
                        padding: "0 24px",
                      }}
                    >
                      Portfolio
                    </a>
                  ) : null}
                  <a
                    href={member.linkedin}
                    className="d-inline-flex align-items-center justify-content-center fw-bold text-decoration-none"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      minHeight: 48,
                      borderRadius: 999,
                      background: "var(--at-neutral-900)",
                      color: "var(--at-neutral-0)",
                      padding: "0 24px",
                    }}
                  >
                    LinkedIn
                  </a>
                  <a
                    href={`mailto:${member.email}`}
                    className="d-inline-flex align-items-center justify-content-center fw-bold text-decoration-none"
                    style={{
                      minHeight: 48,
                      borderRadius: 999,
                      background: "var(--at-neutral-900)",
                      color: "var(--at-neutral-0)",
                      padding: "0 24px",
                    }}
                  >
                    Email
                  </a>
                  <Link
                    href="/team"
                    className="d-inline-flex align-items-center justify-content-center fw-bold text-decoration-none"
                    style={{
                      minHeight: 48,
                      borderRadius: 999,
                      border: "1px solid var(--at-neutral-100)",
                      background: "transparent",
                      color: "var(--at-neutral-900)",
                      padding: "0 24px",
                    }}
                  >
                    Back to team
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {member.highlights.length > 0 ? (
          <section className="pb-120">
            <div className="container">
              <div className="d-flex flex-wrap align-items-end justify-content-between gap-3 mb-40">
                <div>
                  <span className="fz-font-label text-uppercase neutral-500">
                    From the portfolio
                  </span>
                  <h2 className="fz-ds-3 lh-1 fw-500 mt-10 mb-0 neutral-900">
                    A few things {member.name.split(" ")[0]} has worked on
                  </h2>
                </div>
                {member.portfolio ? (
                  <a
                    href={member.portfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                    className="d-inline-flex align-items-center justify-content-center fw-bold text-decoration-none"
                    style={{
                      minHeight: 48,
                      borderRadius: 999,
                      background: "var(--at-neutral-900)",
                      color: "var(--at-neutral-0)",
                      padding: "0 24px",
                    }}
                  >
                    View full portfolio
                  </a>
                ) : null}
              </div>
              <div className="row g-4">
                {member.highlights.map((item, i) => (
                  <div key={item.title} className="col-lg-4 col-md-6">
                    <div
                      className="h-100"
                      style={{
                        padding: "28px",
                        borderRadius: 20,
                        background: "var(--at-neutral-50)",
                      }}
                    >
                      <span className="fz-font-label neutral-500">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="fz-font-2xl fw-500 neutral-900 mt-10 mb-10">
                        {item.title}
                      </h3>
                      <p className="neutral-500 mb-0">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
    </Layout>
  );
}
