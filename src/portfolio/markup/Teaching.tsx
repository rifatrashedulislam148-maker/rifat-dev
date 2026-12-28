/* eslint-disable @next/next/no-img-element -- the pictures are already small WebP files, and the page script swaps them */
// Section #teach. The cards inside are drawn from the saved content
export default function Teaching() {
  return (
    <>
      <section className="w" id="teach">
        <div className="tk">
          <div>
            <h2>I teach what I learn</h2>
            <p className="lead" style={{ marginBottom: 16 }}>
              Simple lessons in Bangla for beginners in programming and English.
            </p>
            <div className="chn">
              <i className="si" id="yt" aria-hidden="true" />
              <div>
                <h3 id="yn" />
                <p id="yd" />
              </div>
              <a className="btn" id="yl">
                Open the channel
              </a>
            </div>
          </div>
          <div className="hd2" id="hd3">
            <img
              src="/portfolio/laptop.webp"
              alt="Rifat holding a laptop, with the YouTube logo and lesson icons circling above his open palm"
            />
            <i className="si big" id="ytb" aria-hidden="true" />
          </div>
        </div>
        <div className="tch" id="tch2" />
        <div className="tabs" id="vt" style={{ marginTop: 24 }} />
        <div className="vds" id="vds" />
      </section>
    </>
  );
}
