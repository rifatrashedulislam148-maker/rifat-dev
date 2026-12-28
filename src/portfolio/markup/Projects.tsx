/* eslint-disable @next/next/no-img-element -- the pictures are already small WebP files, and the page script swaps them */
// Section #projects. The cards inside are drawn from the saved content
export default function Projects() {
  return (
    <>
      <section className="w" id="projects">
        <div className="tk" style={{ marginBottom: 24 }}>
          <div>
            <h2>Projects</h2>
            <p className="lead" style={{ marginBottom: '0' }}>
              What I built, and my part in it.
            </p>
          </div>
          <div className="hd2" id="hd4">
            <img
              src="/portfolio/sunglasses.webp"
              alt="Rifat in sunglasses with his project screens floating above his open palm"
            />
            <div className="scr" id="scr" aria-hidden="true" />
          </div>
        </div>
        <div className="pj" id="pj" />
        <p style={{ textAlign: 'center', marginTop: 20 }}>
          <button id="all" hidden />
        </p>
        <a className="ghc" id="ghc" />
      </section>
    </>
  );
}
