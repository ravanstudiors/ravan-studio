import Link from "next/link";
import { MainMenuRootList } from "@/components/layout/MobileMenuCloneContext";

export default function MainMenuServer() {
  return (
    <MainMenuRootList>
      <li>
        <Link href="/">Home</Link>
      </li>
      <li>
        <Link href="/services">Services</Link>
      </li>
      <li>
        <Link href="/portfolio">Portfolio</Link>
      </li>
      <li>
        <Link href="/about">About</Link>
      </li>
      <li>
        <Link href="/blog">Blog</Link>
      </li>
      <li>
        <Link href="/resources">Resources</Link>
      </li>
      <li>
        <Link href="/contact">Contact</Link>
      </li>

      {/* <li className="has-dropdown">
                <Link href="#">Page</Link>
                <div className="at-submenu submenu at-megamenu">
                    <div className="row">
                        <div className="col-xl-4">
                            <div className="at-megamenu-box">
                                <div className="at-megamenu-title-wrap">
                                    <span className="at-megamenu-title">About Pages </span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13" fill="none">
                                        <path d="M10.0208 3.41421L1.41421 12.0208L0 10.6066L8.60659 2H1.02082V0H12.0208V11H10.0208V3.41421Z" fill="currentColor" />
                                    </svg>
                                </div>
                                <ul>
                                    <li><Link href="/about">About 01</Link></li>
                                    <li><Link href="/about">About 02</Link></li>
                                    <li><Link href="/about">About 03</Link></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-xl-4">
                            <div className="at-megamenu-box">
                                <div className="at-megamenu-title-wrap">
                                    <span className="at-megamenu-title">Service Pages </span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13" fill="none">
                                        <path d="M10.0208 3.41421L1.41421 12.0208L0 10.6066L8.60659 2H1.02082V0H12.0208V11H10.0208V3.41421Z" fill="currentColor" />
                                    </svg>
                                </div>
                                <ul>
                                    <li><Link href="/services">Service 01</Link></li>
                                    <li><Link href="/services">Service 02</Link></li>
                                    <li><Link href="/services">Service 03</Link></li>
                                    <li><Link href="/services-details">Service Details</Link></li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-xl-4">
                            <div className="at-megamenu-box">
                                <div className="at-megamenu-title-wrap">
                                    <span className="at-megamenu-title">Other Pages </span>
                                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 13 13" fill="none">
                                        <path d="M10.0208 3.41421L1.41421 12.0208L0 10.6066L8.60659 2H1.02082V0H12.0208V11H10.0208V3.41421Z" fill="currentColor" />
                                    </svg>
                                </div>
                                <ul>
                                    <li><Link href="/team">Team</Link></li>
                                    <li><Link href="/team-details">Team Details</Link></li>
                                    <li><Link href="/pricing">Pricing</Link></li>
                                    <li><Link href="/coming-soon">Coming Soon</Link></li>
                                    <li><Link href="/faqs">FAQs</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </li>
            <li className="has-dropdown">
                <Link href="#">Portfolio</Link>
                <ul className="at-submenu submenu">
                    <li><Link href="/portfolio">Portfolio 01</Link></li>
                    <li><Link href="/portfolio">Portfolio 02</Link></li>
                    <li><Link href="/portfolio">Portfolio 03</Link></li>
                    <li><Link href="/portfolio">Portfolio 04</Link></li>
                    <li><Link href="/portfolio">Portfolio 05</Link></li>
                    <li><Link href="/portfolio">Portfolio 06</Link></li>
                    <li><Link href="/portfolio">Portfolio Details 01</Link></li>
                    <li><Link href="/portfolio">Portfolio Details 02</Link></li>
                </ul>
            </li>
            <li className="has-dropdown">
                <Link href="#">Shop</Link>
                <ul className="at-submenu submenu">
                    <li><Link href="/product-archive">Products Listing</Link></li>
                    <li><Link href="/product-details">Product Details</Link></li>
                    <li><Link href="/product-cart">Cart</Link></li>
                    <li><Link href="/product-checkout">Checkout</Link></li>
                </ul>
            </li>
            <li className="has-dropdown">
                <Link href="#">News</Link>
                <ul className="at-submenu submenu">
                    <li><Link href="/blog">Blog 01</Link></li>
                    <li><Link href="/blog">Blog 02</Link></li>
                    <li><Link href="/blog">Blog 03</Link></li>
                    <li><Link href="/blog">Blog 04</Link></li>
                    <li><Link href="/blog-details">Post Details</Link></li>
                </ul>
            </li>
            <li className="has-dropdown">
                <Link href="#">Contact</Link>
                <ul className="at-submenu submenu">
                    <li><Link href="/contact">Contact</Link></li>
                    <li><Link href="/contact">Contact 02</Link></li>
                </ul>
            </li> */}
    </MainMenuRootList>
  );
}
