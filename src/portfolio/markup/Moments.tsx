// Section #moments. The cards inside are drawn from the saved content
export default function Moments() {
  return (
    <>
      <section className="w" id="moments">
        <h2>Moments and hobbies</h2>
        <p className="lead">What I enjoy when I am not working.</p>
        <div className="ra hb" id="hb" />
        <h3 style={{ marginTop: 52 }} id="whh">
          A few moments
        </h3>
        <div className="drm" id="drm">
          <div className="dr" id="dr" />
        </div>
        <div className="row" style={{ justifyContent: 'center' }}>
          <button id="db">Back</button>
          <button id="dn">Next</button>
        </div>
        <div id="glw">
          <h3 style={{ marginTop: 44 }}>Photo gallery</h3>
          <div className="tabs" id="glt" style={{ margin: '14px 0 0' }} />
          <div className="glg" id="glg" />
          <p style={{ textAlign: 'center', marginTop: 18 }}>
            <button id="gla" hidden />
          </p>
        </div>
      </section>
    </>
  );
}
