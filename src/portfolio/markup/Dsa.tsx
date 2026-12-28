// Section #dsa. The cards inside are drawn from the saved content
export default function Dsa() {
  return (
    <>
      <section className="w" id="dsa">
        <h2>Data structures and algorithms</h2>
        <p className="lead">
          These run live in your browser, one step at a time. The lit line of C++ is the one running now.
        </p>
        <div className="tabs" id="at" />
        <div className="lab">
          <div>
            <div className="av" id="av" role="img" aria-label="Algorithm picture" />
            <p className="ex" id="ae" aria-live="off" />
            <p id="aw" style={{ margin: '-4px 0 12px' }} />
            <div className="row">
              <button className="pri" id="ap">
                Pause
              </button>
              <button id="as">One step</button>
              <button id="an">New data</button>
              <span className="mut" id="ac" />
            </div>
          </div>
          <div>
            <pre className="code" id="ak" />
            <div className="fact" id="af" />
          </div>
        </div>
        <div className="gr2" style={{ marginTop: 20 }}>
          <figure>
            <h3>Why the right algorithm matters</h3>
            <svg
              id="cpx"
              viewBox="0 0 480 290"
              role="img"
              aria-label="Curves of how the number of steps grows with the input size"
            />
          </figure>
          <figure>
            <h3>Try a size</h3>
            <p className="mut" style={{ margin: '6px 0' }}>
              Items:{' '}
              <b id="cn" style={{ color: 'var(--ink)' }}>
                20
              </b>
            </p>
            <input type="range" id="cr" min="2" max="50" defaultValue="20" aria-label="Number of items" />
            <div id="cb" style={{ marginTop: 14 }} />
          </figure>
        </div>
        <h3 style={{ marginTop: 44 }}>Patterns I look for first</h3>
        <div className="pat" id="pat" />
        <h3 style={{ marginTop: 44 }} id="lch">
          Problems I solved
        </h3>
        <div className="tabs" id="lct" style={{ margin: '14px 0 0' }} />
        <div className="lcg" id="lcg" />
        <p style={{ textAlign: 'center', marginTop: 18 }}>
          <button id="lca" hidden />
        </p>
        <div className="lc" id="lc" />
      </section>
    </>
  );
}
