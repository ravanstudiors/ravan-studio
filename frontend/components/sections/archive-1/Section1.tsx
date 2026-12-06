import Image from "next/image";
import Link from "next/link";
import { getBackendBaseUrl } from "@/lib/backendApi";
import {
  FALLBACK_BLOGS,
  USE_BLOG_FALLBACKS,
  type BlogListItem,
} from "@/lib/blogsApi";

// archive-1 section 1

const ARROW_SVG = (
  <svg
    width="11"
    height="11"
    viewBox="0 0 11 11"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0.21967 9.40717C-0.0732232 9.70006 -0.0732232 10.1749 0.21967 10.4678C0.512563 10.7607 0.987437 10.7607 1.28033 10.4678L0.21967 9.40717ZM10.6875 0.75C10.6875 0.335786 10.3517 2.97145e-09 9.9375 1.50485e-07L3.1875 -2.70983e-07C2.77329 -2.70983e-07 2.4375 0.335786 2.4375 0.75C2.4375 1.16421 2.77329 1.5 3.1875 1.5H9.1875V7.5C9.1875 7.91421 9.52329 8.25 9.9375 8.25C10.3517 8.25 10.6875 7.91421 10.6875 7.5L10.6875 0.75ZM0.75 9.9375L1.28033 10.4678L10.4678 1.28033L9.9375 0.75L9.40717 0.21967L0.21967 9.40717L0.75 9.9375Z"
      fill="currentColor"
    />
  </svg>
);

function toCardProps(blog: BlogListItem) {
  return {
    id: blog.id,
    img: blog.img,
    title: blog.title,
    author: blog.author,
    authorHref: blog.linkAuthor || "/team",
    date: blog.date,
    linkPost: blog.linkPost || "/blog",
    excerpt: blog.excerpt,
  };
}

async function Section1() {
  let blogs: BlogListItem[] = [];

  try {
    const response = await fetch(
      `${getBackendBaseUrl()}/api/blogs?pageSize=1&page=1`,
      {
        next: { revalidate: 60 },
      }
    );
    if (response.ok) {
      const data = await response.json();
      if (data.success && Array.isArray(data.blogs) && data.blogs.length > 0) {
        blogs = data.blogs;
      }
    }
  } catch (error) {
    console.error("Failed to fetch featured blogs:", error);
  }

  // TEMP DEV FALLBACK — remove when API is connected (set USE_BLOG_FALLBACKS=false in blogsApi.ts)
  if (blogs.length === 0 && USE_BLOG_FALLBACKS) {
    blogs = FALLBACK_BLOGS;
  }

  const featuredBlog = blogs[0] ? toCardProps(blogs[0]) : null;

  return (
    <section className="sec-1-archive-1 overflow-hidden pt-150">
      <div className="container">
        <div className="row align-items-end">
          <div className="col-12">
            <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase">
                <span className="text-1">Blog & Resources</span>
                <span className="text-2">Blog & Resources</span>
              </span>
              <i>
                {ARROW_SVG}
                {ARROW_SVG}
              </i>
            </span>
          </div>
          <div className="col-lg-8">
            <h1 className="fz-ds-1 lh-1 fw-500 mb-lg-0 mb-4">
              Insights & Articles
            </h1>
          </div>
          <div className="col-lg-4 ms-auto text-lg-end">
            <h6 className="fw-500 fz-font-lg mb-0">
              Articles and insights shaped by real projects, strategic thinking,
              and a passion for thoughtful design.
            </h6>
          </div>
        </div>

        {featuredBlog ? (
          <div className="row g-4 pt-70 align-items-center">
            <div className="col-lg-6">
              <Link
                href={featuredBlog.linkPost}
                className="d-block overflow-hidden rounded-3 hover-effect-1"
              >
                <Image
                  src={featuredBlog.img}
                  alt={featuredBlog.title}
                  width={800}
                  height={500}
                  style={{
                    objectFit: "cover",
                    width: "100%",
                    height: "400px",
                  }}
                />
              </Link>
            </div>
            <div className="col-lg-6">
              <span className="bg-transparent text-uppercase border px-3 py-1 rounded-pill fz-font-label d-inline-block mb-20">
                FEATURED
              </span>
              <h4 className="fw-600 mb-20">
                <Link
                  href={featuredBlog.linkPost}
                  className="neutral-900 text-decoration-none"
                >
                  {featuredBlog.title}
                </Link>
              </h4>
              {featuredBlog.excerpt ? (
                <p className="fz-font-lg neutral-500 mb-20">
                  {featuredBlog.excerpt}
                </p>
              ) : null}
              <p className="blog-card__meta mb-0">
                <span className="blog-card__meta-text">By </span>
                <Link
                  href={featuredBlog.authorHref}
                  className="blog-card__author"
                >
                  {featuredBlog.author}
                </Link>
                <span className="blog-card__meta-text">
                  {" "}
                  – {featuredBlog.date}
                </span>
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default Section1;
