// Section #path. The cards inside are drawn from the saved content
export default function MyPath() {
  return (
    <>
      <section className="w" id="path">
        <h2>My path so far</h2>
        <p className="lead">From school to my own platform.</p>
        <ol className="yr" id="yr" style={{ marginBottom: 56 }} />
        <div id="lists" />
        <div className="wait" id="waits" style={{ gridTemplateColumns: 'minmax(0,1fr)' }} />
      </section>
    </>
  );
}
