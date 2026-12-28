// Section #research. The cards inside are drawn from the saved content
export default function Research() {
  return (
    <>
      <section className="w" id="research">
        <h2>What I want to find out</h2>
        <p className="lead">
          Six areas I care about, and three questions that come from my own project work.
        </p>
        <h3 id="arh">Research areas</h3>
        <div className="ra" id="ra" />
        <h3 style={{ margin: '48px 0 18px' }} id="qh">
          Questions I want to answer{' '}
          <span className="todo" style={{ fontSize: 15, fontWeight: '500' }}>
            Proposed, Rifat to confirm
          </span>
        </h3>
        <div className="int" id="int" />
      </section>
    </>
  );
}
