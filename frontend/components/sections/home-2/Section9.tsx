const STATS = [
  {
    prefix: "",
    count: 18,
    suffix: "+",
    label: (
      <>
        Projects <br /> Delivered
      </>
    ),
  },
  {
    prefix: "",
    count: 11,
    suffix: "+",
    label: (
      <>
        Industries <br /> Served
      </>
    ),
  },
  {
    prefix: "",
    count: 82,
    suffix: "%",
    label: (
      <>
        Client <br /> Retention
      </>
    ),
  },
];

export default function Section9() {
  return (
    <section className="home-2-section-9 at-item-anime-area">
      <div className="container pt-50 pb-50">
        <div className="row justify-content-center">
          {STATS.map((stat, index) => (
            <div key={index} className="col-lg-4 col-md-6 col-6 text-center">
              <h2
                className="fw-500 mb-0 text-nowrap"
                style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)", lineHeight: 1 }}
              >
                {stat.prefix}
                <span className="odometer" data-count={stat.count}>
                  {stat.count}
                </span>
                {stat.suffix}
              </h2>
              <h6 className="fw-500">{stat.label}</h6>
            </div>
          ))}
        </div>
      </div>

      <style>{`
          .home-2-section-9 {
            background: #f5f5f5;
          }

          .dark .home-2-section-9,
          [data-bs-theme="dark"] .home-2-section-9 {
            background: #0a0a0a !important;
          }
        `}</style>
    </section>
  );
}
