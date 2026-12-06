import Link from "next/link";

export default function Topbar() {
  return (
    <div className="container-2200">
      <div className="topbar bg-neutral-900 changeless mx-lg-3 mx-2">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <div className="date">
              <p className="fz-font-label text-white my-0">9AM-5PM</p>
            </div>
            <div className="topbar__contact ms-lg-auto">
              <Link
                href="mailto:info@ravan.studio"
                className="fz-font-body text-white fw-500 text-break"
              >
                info@ravan.studio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
