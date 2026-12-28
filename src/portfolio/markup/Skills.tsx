/* eslint-disable @next/next/no-img-element -- the pictures are already small WebP files, and the page script swaps them */
// Section #skills. The cards inside are drawn from the saved content
export default function Skills() {
  return (
    <>
      <section className="w" id="skills">
        <div className="tk">
          <div>
            <h2>Tools, and where I used them</h2>
            <p className="lead">
              Turn the cube, or pick a group. Then pick a logo to see the project behind it.
            </p>
            <div className="tabs" id="gt" style={{ marginBottom: '0' }} />
          </div>
          <div className="hd2" id="hd2">
            <img
              src="/portfolio/sunglasses.webp"
              alt="Rifat in sunglasses holding a laptop, with a globe and tool logos circling above his open palm"
            />
            <canvas id="globe2" width="440" height="440" aria-hidden="true" />
          </div>
        </div>
        <div className="sk">
          <div className="stage" id="stage">
            <div className="cube" id="cube" />
          </div>
          <div className="ring" id="ring" />
        </div>
        <div className="mq" id="mq" />
        <h3 style={{ marginTop: 46 }} id="skh">
          All skills in one list
        </h3>
        <div className="skl" id="skl" />
        <div id="tls" />
      </section>
    </>
  );
}
