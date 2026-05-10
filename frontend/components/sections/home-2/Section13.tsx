import Link from "next/link";
import ArticleCard2 from "@/components/cards/ArticleCard2";

const ARROW_SVG = (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
            fill="currentColor"
        />
    </svg>
);

const ARTICLES = [
  {
    classList: "blog-card-2-wrap scroll-move-up",
    categoryFilter: "",
    linkPost: "/blog/semantic-seo",
    linkAuthor: "/team-details",
    img: "/assets/imgs/pages/img-50.webp",
    category: "SEO",
    title:
      "What Is Semantic SEO and Why It Changes Everything for Your Business",
    excerpt:
      "Understand how search engines interpret meaning, not just keywords, and how semantic SEO builds long-term visibility and authority.",
    author: "Admin",
    date: "July 10, 2026",
  },
  {
    classList: "blog-card-2-wrap scroll-move-up",
    categoryFilter: "",
    linkPost: "/blog/custom-vs-off-the-shelf",
    linkAuthor: "/team-details",
    img: "/assets/imgs/pages/img-51.webp",
    category: "Software",
    title:
      "Custom Software vs. Off-the-Shelf: A Decision Framework for Growing Businesses",
    excerpt:
      "A practical framework to help you decide when to invest in custom solutions versus using ready-made tools.",
    author: "Admin",
    date: "July 12, 2026",
  },
  {
    classList: "blog-card-2-wrap scroll-move-up",
    categoryFilter: "",
    linkPost: "/blog/case-study-platform",
    linkAuthor: "/team-details",
    img: "/assets/imgs/pages/img-52.webp",
    category: "Case Study",
    title: "How We Built a Client Platform in 10 Weeks: A Technical Case Study",
    excerpt:
      "A breakdown of architecture, development sprints, and decisions behind delivering a scalable platform under tight timelines.",
    author: "Admin",
    date: "July 15, 2026",
  },
  {
    classList: "blog-card-2-wrap scroll-move-up",
    categoryFilter: "",
    linkPost: "/blog/lms-benefits",
    linkAuthor: "/team-details",
    img: "/assets/imgs/pages/img-53.webp",
    category: "Education Tech",
    title: "Why Every Institute Needs a Learning Management System in 2026",
    excerpt:
      "Explore how LMS platforms streamline operations, improve learning outcomes, and scale educational institutions.",
    author: "Admin",
    date: "July 18, 2026",
  },
  {
    classList: "blog-card-2-wrap scroll-move-up",
    categoryFilter: "",
    linkPost: "/blog/property-management",
    linkAuthor: "/team-details",
    img: "/assets/imgs/pages/img-54.webp",
    category: "Real Estate Tech",
    title:
      "Modern Property Management Systems: From Spreadsheets to Smart Platforms",
    excerpt:
      "How digital systems simplify tenant management, automate payments, and provide real-time property insights.",
    author: "Admin",
    date: "July 20, 2026",
  },
  {
    classList: "blog-card-2-wrap scroll-move-up",
    categoryFilter: "",
    linkPost: "/blog/scaling-digital-products",
    linkAuthor: "/team-details",
    img: "/assets/imgs/pages/img-55.webp",
    category: "Product Strategy",
    title: "Scaling Digital Products: From MVP to Market Leader",
    excerpt:
      "A guide to evolving your product through iterations, data, and continuous optimization.",
    author: "Admin",
    date: "July 22, 2026",
  },
];

export default function Section13() {
    return (
      <section className="home-2-section-13 pb-100">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <div className="d-flex flex-wrap gap-4 align-items-end justify-content-between border-bottom border-neutral-100 pb-4 bg-neutral-0 at-header-pin p-relative z-index-3 pt-100">
                <div>
                  <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
                    <span className="text-uppercase">
                      <span className="text-1">Article & Blog</span>
                      <span className="text-2">Article & Blog</span>
                    </span>
                    <i>
                      {ARROW_SVG}
                      {ARROW_SVG}
                    </i>
                  </span>
                  <h1 className="fz-ds-1 mb-0">
                    INSIGHTS
                  </h1>
                </div>
                <div>
                  <Link className="at-btn px-5" href="/archive-2">
                    <span>
                      <span className="text-1 text-capitalize">
                        ALL ARTICLES
                      </span>
                      <span className="text-2 text-capitalize">
                        ALL ARTICLES
                      </span>
                    </span>
                    <i>
                      {ARROW_SVG}
                      {ARROW_SVG}
                    </i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="row p-relative z-1">
            <div className="col-xxl-9 ms-auto mt-70 d-flex flex-column gap-4">
              {ARTICLES.map((item, index) => (
                <ArticleCard2
                  key={index}
                  classList={item.classList}
                  categoryFilter={item.categoryFilter}
                  linkPost={item.linkPost}
                  linkAuthor={item.linkAuthor}
                  img={item.img}
                  category={item.category}
                  title={item.title}
                  excerpt={item.excerpt}
                  author={item.author}
                  date={item.date}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
}
