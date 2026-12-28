// Moving lights, dots and the reading bar
export default function Backdrop() {
  return (
    <>
      <>
        <div className="sky" aria-hidden="true">
          <b />
          <b />
          <b />
          <canvas id="dust" />
        </div>
        <div id="bar" aria-hidden="true" />
      </>
    </>
  );
}
