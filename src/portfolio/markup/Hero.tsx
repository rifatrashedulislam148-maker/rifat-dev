/* eslint-disable @next/next/no-img-element -- the pictures are already small WebP files, and the page script swaps them */
// First screen
export default function Hero() {
  return (
    <>
      <div className="hero" id="home">
        <div className="w">
          <div className="ht">
            <p className="open" id="open" />
            <h1 id="nmh" aria-label="Rashedul Islam Rifat">
              <span className="nm" id="nm" aria-hidden="true" />
            </h1>
            <p className="typ" id="typ" aria-label="AI researcher in training, full-stack builder, founder">
              AI researcher in training
            </p>
            <p className="say" id="say" />
            <div className="row">
              <a className="btn pri" id="hbtn" href="#papers">
                See publications
              </a>
              <a className="btn" href="#contact">
                Contact me
              </a>
              <span id="cv" />
            </div>
            <div className="soc" id="soc" />
            <div className="now" id="now" hidden />
          </div>
          <div className="me">
            <img
              id="pic0"
              src="/portfolio/hero.webp"
              alt="Rifat in a plum blazer, holding a spinning globe above both hands"
            />
            <canvas id="globe" width="440" height="440" aria-hidden="true" />
            <div className="orb" id="orb" aria-hidden="true" />
          </div>
        </div>
      </div>
    </>
  );
}
