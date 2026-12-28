/* eslint-disable @next/next/no-img-element -- the pictures are already small WebP files, and the page script swaps them */
// Section #founder. The cards inside are drawn from the saved content
export default function Startup() {
  return (
    <>
      <section className="w" id="founder">
        <h2>The startup I founded</h2>
        <p className="lead" style={{ marginBottom: '0' }}>
          A study-abroad platform for students in Bangladesh.
        </p>
        <div className="fd">
          <div className="fp">
            <img
              id="fdp"
              src="/portfolio/laptop.webp"
              alt="Rifat, founder of BellaRossa Campora, presenting it with an open palm"
            />
            <div className="orb2" aria-hidden="true">
              <i />
              <b>
                <svg viewBox="0 0 48 48">
                  <path d="M4 18L24 9l20 9-20 9zM12 22v11c7 6 17 6 24 0V22M44 18v13" />
                </svg>
              </b>
            </div>
          </div>
          <div className="ft2">
            <div className="wm" id="wm" />
            <p className="fx" id="fx" />
            <ul className="fc" id="fc" />
            <div className="row" id="fl2" style={{ marginTop: 22 }} />
          </div>
        </div>
        <h3 id="fuh" style={{ marginTop: 56, fontSize: 28 }}>
          Where I am taking it
        </h3>
        <svg className="rd" id="rd" viewBox="0 0 1000 160" aria-hidden="true">
          <path className="r0" d="M20 128C150 128 150 60 300 74S470 120 620 78S800 18 980 24" />
          <path
            className="r1"
            pathLength="1"
            d="M20 128C150 128 150 60 300 74S470 120 620 78S800 18 980 24"
          />
          <g className="st3">
            <circle cx="152" cy="96" r="13" />
            <circle cx="486" cy="99" r="13" />
            <circle cx="819" cy="28" r="13" />
          </g>
          <g id="rk">
            <path d="M26 0C16 -11 0 -12 -12 -8L-12 8C0 12 16 11 26 0Z" fill="#fff" />
            <circle cx="8" r="4.5" fill="#f43f5e" />
            <path d="M-12 -8L-22 -15L-18 -4ZM-12 8L-22 15L-18 4Z" fill="#f43f5e" />
            <path className="fm2" d="M-14 -5L-36 0L-14 5Z" fill="#ffc95e" />
          </g>
        </svg>
        <div className="fu" id="fu" />
      </section>
    </>
  );
}
