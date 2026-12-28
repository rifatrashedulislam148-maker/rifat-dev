/* eslint-disable @next/next/no-img-element -- the pictures are already small WebP files, and the page script swaps them */
// Section #contact. The cards inside are drawn from the saved content
export default function Contact() {
  return (
    <>
      <section className="con" id="contact" style={{ paddingTop: '0' }}>
        <div className="w">
          <div className="tk">
            <div>
              <h2>Looking for a research student?</h2>
              <p className="lead" style={{ marginBottom: '0' }}>
                I would be glad to talk about your lab and how I could help. Write to me and I will reply by
                email.
              </p>
              <div className="row" id="ct2" />
            </div>
            <div className="hd2" id="hd5">
              <img src="/portfolio/laptop.webp" alt="Rifat with an envelope floating above his open palm" />
              <i
                className="big"
                style={{ background: 'var(--vio)', boxShadow: '0 0 44px var(--ga)' }}
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 48 48"
                  width="56%"
                  fill="none"
                  stroke="var(--on)"
                  strokeWidth={3}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                >
                  <path d="M5 11h38v27H5zM5 12l19 15 19-15" />
                </svg>
              </i>
            </div>
          </div>
          <form className="cfm" id="cf" noValidate>
            <h3>Send me a message</h3>
            <div className="wd3">
              <span className="lb" id="pul">
                I am reaching out about
              </span>
              <div className="pus" id="pus" role="group" aria-labelledby="pul" />
            </div>
            <label>
              Name
              <input id="m-n" maxLength={80} autoComplete="name" placeholder="Your name" />
            </label>
            <label>
              Email
              <input
                id="m-e"
                type="email"
                maxLength={120}
                autoComplete="email"
                placeholder="you@example.com"
              />
            </label>
            <label className="wd3">
              Message
              <textarea id="m-t" rows={4} maxLength={1500} placeholder="Tell me a bit about it" />
            </label>
            <div className="wd3 row">
              <label className="hp" aria-hidden="true">
                Website
                <input id="m-w" tabIndex={-1} autoComplete="off" />
              </label>
              <button className="pri" id="cfb">
                <svg className="gx ui" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 11L21 3l-7 18-3-7zM11 14l10-11" />
                </svg>
                Send message
              </button>
              <p id="cfe" role="status" className="err" />
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
