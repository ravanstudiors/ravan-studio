"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import RevealText from "@/components/effects/RevealText";
import ArticleCard1 from "@/components/cards/ArticleCard1";
import {
  fetchBlogs,
  FALLBACK_BLOGS,
  USE_BLOG_FALLBACKS,
  type BlogListItem,
} from "@/lib/blogsApi";

const BLOG_PREVIEW_COUNT = 3;
const PREVIEW_FALLBACK_BLOGS = FALLBACK_BLOGS.slice(0, BLOG_PREVIEW_COUNT);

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

export default function Section13() {
  const [blogs, setBlogs] = useState<BlogListItem[]>([]);
  const [isFallback, setIsFallback] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadBlogs() {
      setIsLoading(true);
      const fetchedBlogs = await fetchBlogs(1, BLOG_PREVIEW_COUNT);
      if (fetchedBlogs.length > 0) {
        setBlogs(fetchedBlogs.slice(0, BLOG_PREVIEW_COUNT));
        setIsFallback(false);
        setIsLoading(false);
        return;
      }

      if (USE_BLOG_FALLBACKS) {
        setBlogs(PREVIEW_FALLBACK_BLOGS);
        setIsFallback(true);
      } else {
        setBlogs([]);
        setIsFallback(false);
      }
      setIsLoading(false);
    }

    void loadBlogs();
  }, []);

  return (
    <div className="at-sec13-thumb fix w-100 scale-up-img p-relative pt-120 pb-120">
      <div className="container">
        <div className="row align-items-end mb-50">
          <div className="col-lg-8 col-xxl-6">
            <span className="at-btn common-black bg-transparent mb-10 rounded-0 p-0">
              <span className="text-uppercase">
                <span className="text-1">INSIGHTS</span>
                <span className="text-2">INSIGHTS</span>
              </span>
              <i>
                {ARROW_SVG}
                {ARROW_SVG}
              </i>
            </span>
            <h2 className="alt-section-title lh-1 neutral-900 fw-700 mb-30 reveal-text mb-0">
              <RevealText>Thinking That Moves the Industry Forward.</RevealText>
            </h2>
          </div>
          <div className="ms-auto col-auto">
            <div className="at-btn-group at_fade_anim" data-delay=".4">
              <Link className="at-btn-circle" href="/blog">
                {ARROW_SVG}
              </Link>

              <Link className="at-btn z-index-1" href="/blog">
                Read All Insights
              </Link>

              <Link className="at-btn-circle" href="/blog">
                {ARROW_SVG}
              </Link>
            </div>
          </div>
        </div>
        {isFallback ? (
          <div className="row mb-4">
            <div className="col-lg-8 mx-auto text-center">
              <p className="fz-font-sm neutral-500 mb-0">
                Preview mode — showing sample insights while the blog API is
                unavailable.
              </p>
            </div>
          </div>
        ) : null}
        <div className="row g-4">
          {isLoading ? (
            <div className="col-12 text-center py-4">
              <p className="fz-font-sm neutral-500 mb-0">Loading insights...</p>
            </div>
          ) : blogs.length > 0 ? (
            blogs.map((blog) => (
              <div key={blog.id} className="col-lg-4 col-md-6 col-12">
                <ArticleCard1
                  category={blog.category}
                  linkPost={blog.linkPost}
                  linkAuthor={blog.linkAuthor}
                  img={blog.img}
                  title={blog.title}
                  author={blog.author}
                  date={blog.date}
                />
              </div>
            ))
          ) : (
            <div className="col-12 text-center py-4">
              <p className="fz-font-sm neutral-500 mb-0">No insights available.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
