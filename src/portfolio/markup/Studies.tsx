import type { CSSProperties } from 'react';

// Section #studies. The cards inside are drawn from the saved content
export default function Studies() {
  return (
    <>
      <section className="w" id="studies">
        <h2>Studies inside BellaRossa Campora</h2>
        <p className="lead">
          These are small tests I ran while building, not published results. They show how I check an AI
          before students use it.
        </p>
        <div className="stu" id="stu" />
        <h3 style={{ marginTop: 56, fontSize: 28 }}>From Dhaka to a campus abroad</h3>
        <p className="lead" style={{ marginBottom: 18 }}>
          What BellaRossa Campora does for a student. Turn a card to read more.
        </p>
        <div className="jm">
          <canvas
            id="jm"
            role="img"
            aria-label="World map with a plane flying from Dhaka to study destinations"
          />
          <p id="jl" />
        </div>
        <div className="deal" id="md" style={{ '--n': '5' } as CSSProperties} />
      </section>
    </>
  );
}
