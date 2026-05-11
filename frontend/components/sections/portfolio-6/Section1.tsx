"use client";

import PortfolioCard2 from "@/components/cards/PortfolioCard2";
import { usePublicProjects } from "@/hooks/usePublicProjects";
import { inferPortfolioFilter, type PublicPortfolioListItem } from "@/lib/projectsApi";

export default function Section1() {
    const { projects, loading, error } = usePublicProjects();

    return (
        <div className="bg-neutral-50">
            <section className="sec-1-portfolio-6 overflow-hidden pt-150">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="sec-head">
                                <h1 className="fz-ds-1 fw-500 lh-1 text-center mb-40">
                                    Work in Action
                                </h1>
                            </div>
                        </div>
                    </div>
                    {loading ? (
                        <p className="text-center py-80 fz-font-lg neutral-900">Loading...</p>
                    ) : null}
                    {!loading && (error || !projects.length) ? (
                        <p className="text-center py-80 fz-font-lg neutral-900">{error || "No projects yet."}</p>
                    ) : null}
                    <div className="row">
                        <div className="col-lg-6 col-md-8 mx-auto">
                            {!loading && projects.length
                                ? projects.map((p: PublicPortfolioListItem) => (
                                      <PortfolioCard2
                                          key={p.slug}
                                          classList="card-3d"
                                          filterBucket={inferPortfolioFilter(p.category)}
                                          pillLabel={p.tags.length ? p.tags[0] : undefined}
                                          link={`/portfolio-details-1/${encodeURIComponent(p.slug)}`}
                                          linkCase={`/portfolio-details-1/${encodeURIComponent(p.slug)}`}
                                          img={p.img}
                                          headline={p.description?.slice(0, 140) || p.category}
                                          description={p.description || `${p.category} portfolio entry.`}
                                          title={p.title}
                                          featuredHtml={
                                              p.featured ? (
                                                  <span className="alt-portfolio-tag bg-theme-primary px-3 py-2 rounded-pill p-absolute top-0 end-0 m-4 fz-10 fw-600 text-white">
                                                      FEATURED CASE
                                                  </span>
                                              ) : undefined
                                          }
                                      />
                                  ))
                                : null}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
