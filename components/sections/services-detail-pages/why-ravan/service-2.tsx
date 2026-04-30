"use client";

export default function Section2() {
    return (
      <section className="sec-2-home-3">
        <div className="bg-neutral-900 py-5">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-xl-8 col-lg-10">
                <div>
                  <h2
                    className="fw-700 mb-4 neutral-0"
                    style={{ fontSize: "2.1rem", lineHeight: 1.1 }}
                  >
                    Why Ravan Studio
                  </h2>
                  <p
                    className="neutral-0 mb-0"
                    style={{
                      fontSize: "1.1rem",
                      lineHeight: 1.8,
                      opacity: 0.92,
                    }}
                  >
                    We build backend systems for maintainability, not just
                    functionality. When you hand the codebase over to another
                    developer in two years, they should understand it
                    immediately.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
}
