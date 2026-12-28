// Section #work. The cards inside are drawn from the saved content
export default function HowIWork() {
  return (
    <>
      <section className="w" id="work">
        <h2>How I work</h2>
        <p className="lead">The same circle for a paper and for a product. Pick a step.</p>
        <div className="cyc">
          <svg viewBox="0 0 440 440" id="cyc" role="group" aria-label="Research cycle" />
          <div className="say2">
            <h3 id="cyt" />
            <p id="cyp" />
            <button id="cyn">Next step</button>
          </div>
        </div>
        <h3 style={{ marginTop: 48 }}>One real example: how Bella answers a student</h3>
        <ol className="fl" id="fl" />
      </section>
    </>
  );
}
