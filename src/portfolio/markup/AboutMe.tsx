// Section #about. The cards inside are drawn from the saved content
export default function AboutMe() {
  return (
    <>
      <section className="w" id="about">
        <div className="abt">
          <button className="fr" id="abp" aria-label="Show the next photo" />
          <div>
            <h2>A little about me</h2>
            <p className="lead">I study, I build, and I teach what I learn.</p>
            <dl className="abl" id="abl" />
          </div>
        </div>
      </section>
    </>
  );
}
