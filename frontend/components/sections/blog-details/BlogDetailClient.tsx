"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

const CHEVRON_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="6" height="11" viewBox="0 0 6 11" fill="none">
        <path
            d="M0.666992 0.666672L5.33366 5.33334L0.666992 10"
            stroke="#585959"
            strokeWidth="1.33333"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const TWITTER_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 16 15" fill="none" aria-hidden="true">
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M0 0H5.25L8.98421 5.21053L13.5 0H15.5L9.8895 6.47368L16 15H10.75L7.01579 9.7895L2.5 15H0.5L6.11053 8.52632L0 0ZM11.5204 13.5L2.92043 1.5H4.47957L13.0796 13.5H11.5204Z"
            fill="currentColor"
        />
    </svg>
);

const FACEBOOK_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path
            d="M12.4024 18V11.0344H14.7347L15.0838 8.3265H12.4024V6.59765C12.4024 5.81364 12.62 5.27934 13.7443 5.27934L15.1783 5.27867V2.85676C14.9302 2.82382 14.0791 2.75006 13.0888 2.75006C11.0213 2.75006 9.606 4.01198 9.606 6.32952V8.3265H7.2677V11.0344H9.606V18H1C0.44772 18 0 17.5523 0 17V1C0 0.44772 0.44772 0 1 0H17C17.5523 0 18 0.44772 18 1V17C18 17.5523 17.5523 18 17 18H12.4024Z"
            fill="currentColor"
        />
    </svg>
);

const INSTAGRAM_SVG = (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path
            d="M9.92475 0C10.9376 0.00167406 11.4509 0.00703828 11.8945 0.0202418L12.0692 0.025948C12.2709 0.0331213 12.47 0.0421215 12.7101 0.0533719C13.6678 0.0976265 14.3211 0.249129 14.8949 0.471887C15.4881 0.700648 15.9892 1.00966 16.4894 1.50993C16.9889 2.0102 17.298 2.51271 17.5275 3.10448C17.7494 3.67751 17.901 4.33153 17.946 5.28931C17.9567 5.52933 17.9653 5.72841 17.9725 5.93024L17.9781 6.10492C17.9913 6.5484 17.9973 7.06177 17.9992 8.07471L17.9999 8.74577C18 8.82777 18 8.91237 18 8.99967L17.9999 9.25357L17.9994 9.92472C17.9977 10.9376 17.9923 11.451 17.9791 11.8944L17.9734 12.0691C17.9662 12.271 17.9572 12.4701 17.946 12.7101C17.9017 13.6679 17.7494 14.3211 17.5275 14.8949C17.2987 15.4882 16.9889 15.9892 16.4894 16.4895C15.9892 16.989 15.4859 17.298 14.8949 17.5275C14.3211 17.7495 13.6678 17.901 12.7101 17.946C12.47 17.9567 12.2709 17.9654 12.0692 17.9725L11.8945 17.9781C11.4509 17.9914 10.9376 17.9973 9.92475 17.9993L9.25359 18C9.1716 18 9.087 18 8.99969 18H8.7458L8.07464 17.9994C7.06175 17.9977 6.54839 17.9924 6.1049 17.9791L5.93022 17.9734C5.72839 17.9662 5.5293 17.9572 5.2893 17.946C4.33151 17.9018 3.67899 17.7495 3.10448 17.5275C2.51195 17.2988 2.01018 16.989 1.50992 16.4895C1.00965 15.9892 0.701394 15.4859 0.471886 14.8949C0.249129 14.3211 0.0983735 13.6679 0.053372 12.7101C0.0426796 12.4701 0.0339582 12.271 0.026893 12.0691L0.0212318 11.8944C0.00806435 11.451 0.00206123 10.9376 0.000117163 9.92472L0 8.07471C0.00167406 7.06177 0.00702925 6.5484 0.0202327 6.10492L0.0259479 5.93024C0.0331212 5.72841 0.0421216 5.52933 0.053372 5.28931C0.0976175 4.33078 0.249129 3.67825 0.471886 3.10448C0.700638 2.51196 1.00965 2.0102 1.50992 1.50993C2.01018 1.00966 2.51271 0.701396 3.10448 0.471887C3.67825 0.249129 4.33077 0.0983735 5.2893 0.0533719C5.5293 0.0426885 5.72839 0.0339673 5.93022 0.026902L6.1049 0.0212407C6.54839 0.00806417 7.06175 0.00206102 8.07464 0.000116949L9.92475 0ZM8.99969 4.49953C6.51298 4.49953 4.49952 6.51518 4.49952 8.99967C4.49952 11.4864 6.51517 13.4998 8.99969 13.4998C11.4864 13.4998 13.4998 11.4842 13.4998 8.99967C13.4998 6.513 11.4841 4.49953 8.99969 4.49953ZM8.99969 6.2996C10.491 6.2996 11.6998 7.50805 11.6998 8.99967C11.6998 10.4909 10.4913 11.6998 8.99969 11.6998C7.50843 11.6998 6.29958 10.4914 6.29958 8.99967C6.29958 7.50841 7.50798 6.2996 8.99969 6.2996ZM13.7249 3.14949C13.1045 3.14949 12.5998 3.65342 12.5998 4.27376C12.5998 4.89411 13.1037 5.39882 13.7249 5.39882C14.3452 5.39882 14.8499 4.89489 14.8499 4.27376C14.8499 3.65342 14.3443 3.14871 13.7249 3.14949Z"
            fill="currentColor"
        />
    </svg>
);

type BlogDetail = {
    id: string;
    title: string;
    author: string;
    date: string;
    category: string;
    img: string;
    content?: string;
    excerpt?: string;
    image2?: string;
    image3?: string;
    image4?: string;
};

export default function BlogDetailClient() {
    const searchParams = useSearchParams();
    const slug = searchParams.get('slug');
    
    const [blog, setBlog] = useState<BlogDetail | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!slug) {
            setError('No blog specified');
            setIsLoading(false);
            return;
        }

        const fetchBlog = async () => {
            try {
                setIsLoading(true);
                const response = await fetch(`http://localhost:3002/api/blogs/${slug}`);
                if (!response.ok) throw new Error('Failed to fetch blog');

                const data = await response.json();
                if (data.success && data.blog) {
                    setBlog(data.blog);
                }
            } catch (err) {
                console.error('Error fetching blog:', err);
                setError('Failed to load blog');
            } finally {
                setIsLoading(false);
            }
        };

        fetchBlog();
    }, [slug]);

    if (isLoading) {
        return (
            <section className="sec-1-blog-details overflow-hidden pt-150 pb-100">
                <div className="container">
                    <div className="col-12 text-center py-5">
                        <p>Loading blog...</p>
                    </div>
                </div>
            </section>
        );
    }

    if (error || !blog) {
        return (
            <section className="sec-1-blog-details overflow-hidden pt-150 pb-100">
                <div className="container">
                    <div className="col-12 text-center py-5">
                        <p>{error || 'Blog not found'}</p>
                        <Link href="/archive-1" className="at-btn">Back to Blog</Link>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="sec-1-blog-details overflow-hidden pt-150 pb-100">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-8 mx-auto">
                        <div className="nav-menu d-flex align-items-center gap-2 pb-2">
                            <Link href="/archive-1" className="nav-menu__item neutral-900">
                                Blog
                            </Link>
                            <span className="nav-menu__item-separator">{CHEVRON_SVG}</span>
                            <span className="nav-menu__item neutral-500">{blog.category}</span>
                        </div>
                        <h2 className="fw-600 lh-1 mb-0">
                            {blog.title}
                        </h2>
                        <div className="d-flex flex-column flex-md-row align-items-md-end gap-2 justify-content-between pt-30">
                            <div className="d-flex align-items-center gap-2">
                                <div className="size-56 rounded-circle overflow-hidden">
                                    <Image
                                        className="img-cover"
                                        src="/assets/imgs/template/avatar/avatar-21.webp"
                                        alt={blog.author}
                                        width={56}
                                        height={56}
                                    />
                                </div>
                                <div>
                                    <h6 className="mb-0">{blog.author}</h6>
                                    <span className="nav-menu__item fz-font-sm neutral-500">
                                        {blog.date}
                                    </span>
                                </div>
                            </div>
                            <div className="d-flex align-items-center gap-4">
                                <span className="nav-menu__item fz-font-label fw-600 neutral-500">
                                    SHARE THIS ARTICLE
                                </span>
                                <ul className="at-social-list list-unstyled d-flex flex-wrap align-items-end gap-md-4 gap-3">
                                    <li>
                                        <Link
                                            href="#"
                                            className="at-social__link d-flex align-items-center gap-2"
                                            aria-label="Twitter"
                                        >
                                            {TWITTER_SVG}
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="#"
                                            className="at-social__link d-flex align-items-center gap-2"
                                            aria-label="Facebook"
                                        >
                                            {FACEBOOK_SVG}
                                        </Link>
                                    </li>
                                    <li>
                                        <Link
                                            href="#"
                                            className="at-social__link d-flex align-items-center gap-2"
                                            aria-label="Instagram"
                                        >
                                            {INSTAGRAM_SVG}
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 py-5 text-center">
                        <Image
                            src={blog.img}
                            className="img-fluid"
                            alt={blog.title}
                            width={1400}
                            height={800}
                            style={{ width: '100%', height: 'auto' }}
                        />
                    </div>
                    <div className="col-lg-8 mx-auto">
                        <div className="content">
                            {/* Excerpt/First paragraph */}
                            <h6 className="fz-font-2xl fw-400 mb-60">
                                {blog.excerpt || 'Blog content'}
                            </h6>
                            
                            {/* Main blog content - render three sections with images between them */}
                            {blog.content ? (() => {
                                const sections = blog.content.split('|||SECTION_BREAK|||');
                                const section1 = sections[0]?.trim() || '';
                                const section2 = sections[1]?.trim() || '';
                                const section3 = sections[2]?.trim() || '';

                                return (
                                    <div className="fz-font-lg neutral-900">
                                        {/* Section 1 */}
                                        {section1 && (
                                            <div className="mb-60">
                                                {section1.includes('<') ? (
                                                    <div dangerouslySetInnerHTML={{ __html: section1 }} />
                                                ) : (
                                                    <>
                                                        {section1.split('\n\n').map((paragraph, idx) => (
                                                            <p key={idx} className="mb-30">{paragraph}</p>
                                                        ))}
                                                    </>
                                                )}
                                            </div>
                                        )}

                                        {/* Image 2 and 3 - After section 1 */}
                                        {(blog.image2 || blog.image3) && (
                                            <div className="row mb-60 g-4">
                                                {blog.image2 && (
                                                    <div className="col-md-6">
                                                        <Image
                                                            src={blog.image2}
                                                            className="img-fluid rounded"
                                                            alt="Blog content image 2"
                                                            width={500}
                                                            height={650}
                                                            style={{ width: '100%', height: 'auto' }}
                                                        />
                                                    </div>
                                                )}
                                                {blog.image3 && (
                                                    <div className={blog.image2 ? "col-md-6" : "col-md-12"}>
                                                        <Image
                                                            src={blog.image3}
                                                            className="img-fluid rounded"
                                                            alt="Blog content image 3"
                                                            width={500}
                                                            height={650}
                                                            style={{ width: '100%', height: 'auto' }}
                                                        />
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {/* Section 2 */}
                                        {section2 && (
                                            <div className="mb-60">
                                                {section2.includes('<') ? (
                                                    <div dangerouslySetInnerHTML={{ __html: section2 }} />
                                                ) : (
                                                    <>
                                                        {section2.split('\n\n').map((paragraph, idx) => (
                                                            <p key={idx} className="mb-30">{paragraph}</p>
                                                        ))}
                                                    </>
                                                )}
                                            </div>
                                        )}

                                        {/* Image 4 - Full width before section 3 */}
                                        {blog.image4 && (
                                            <figure className="mt-60 mb-60">
                                                <Image
                                                    src={blog.image4}
                                                    alt="Blog content image 4"
                                                    width={1400}
                                                    height={800}
                                                    style={{ width: '100%', height: 'auto' }}
                                                />
                                                <figcaption className="text-center neutral-700 fst-italic mt-2">
                                                    Image by the author
                                                </figcaption>
                                            </figure>
                                        )}

                                        {/* Section 3 */}
                                        {section3 && (
                                            <div>
                                                {section3.includes('<') ? (
                                                    <div dangerouslySetInnerHTML={{ __html: section3 }} />
                                                ) : (
                                                    <>
                                                        {section3.split('\n\n').map((paragraph, idx) => (
                                                            <p key={idx} className="mb-30">{paragraph}</p>
                                                        ))}
                                                    </>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                );
                            })() : (
                                <p className="fz-font-lg neutral-900">
                                    No content available for this blog post.
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
