// Top menu and the chat window
export default function Header() {
  return (
    <>
      <header>
        <div className="w">
          <button id="mb" className="mb" aria-label="Open the menu" aria-expanded="false" aria-controls="nav">
            <i />
            <i />
            <i />
          </button>
          <b id="nm2">Rashedul Islam Rifat</b>
          <nav id="nav" aria-label="Sections">
            <a href="#home">Home</a>
            <a href="#research">Research</a>
            <a href="#papers">Publications</a>
            <a href="#docs" className="nvi">
              <svg className="gx ui" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6" />
              </svg>
              Proposals
            </a>
            <a href="#founder">Startup</a>
            <a href="#base">Foundation</a>
            <a href="#dsa">DSA</a>
            <a href="#projects">Projects</a>
            <a href="#teach">Teaching</a>
            <a href="#skills">Skills</a>
            <a href="#path">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
          <button id="adm" hidden>
            Back to site
          </button>
          <aside className="bot" id="bot" aria-label="Chat assistant">
            <div className="bp" id="bp" role="dialog" aria-labelledby="bn" hidden>
              <div className="bh">
                <span className="bav" id="bav" />
                <div>
                  <b id="bn" />
                  <small>AI assistant. Please keep private details out of the chat</small>
                </div>
                <button id="bx" aria-label="Close the chat">
                  &#10005;
                </button>
              </div>
              <div className="lg2" id="lg2" role="log" aria-live="polite" />
              <form className="bf" id="bf">
                <input
                  id="bi"
                  maxLength={300}
                  autoComplete="off"
                  aria-label="Your question"
                  placeholder="Ask about Rifat"
                />
                <button className="pri" aria-label="Send">
                  <svg className="gx ui" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 12h15M13 6l6 6-6 6" />
                  </svg>
                </button>
              </form>
            </div>
            <button className="bb" id="bb" aria-expanded="false" aria-controls="bp" />
          </aside>
        </div>
      </header>
    </>
  );
}
