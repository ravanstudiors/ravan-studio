import Image from "next/image";

// Team page Section 1 - Hero (Ravan Studio + contact + banner)

export default function Section1() {
  return (
    <section className="sec-1-services pt-150 border-bottom-100 overflow-hidden">
      <div className="container">
        <div className="row align-items-center mb-20">
          <div className="col-lg-9">
            <h1 className="section-title d-flex fw-600 fz-200 reveal-text mb-0">
              Ravan Studio
            </h1>
          </div>
          <div className="col-lg-3 ms-auto text-lg-end">
            <h5>
              <a
                href="mailto:info@ravan.studio"
                className="text-decoration-none"
              >
                info@ravan.studio
              </a>
            </h5>
            <h6 className="fw-600">
              <a href="tel:+923138618778" className="text-decoration-none">
                +92 313 8618778
              </a>
            </h6>
          </div>
        </div>
      </div>
      <div className="at-banner-thumb overflow-hidden scale-up-img">
        <Image
          className="img-cover scale-up"
          data-speed=".4"
          src="/assets/imgs/pages/img-153.webp"
          alt="The Ravan Studio team at work"
          width={1920}
          height={800}
        />
      </div>
    </section>
  );
}
