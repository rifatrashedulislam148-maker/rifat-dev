/* eslint-disable @next/next/no-img-element -- the pictures are already small WebP files, and the page script swaps them */
// Photo viewer, page change cover and small messages
export default function Overlays() {
  return (
    <>
      <>
        <dialog className="lbx" id="lbx" aria-label="Photo">
          <img id="lbi" src="/portfolio/hero.webp" alt="" />
          <p id="lbc" />
          <button id="lbp" aria-label="Previous photo">
            &lsaquo;
          </button>
          <button id="lbn" aria-label="Next photo">
            &rsaquo;
          </button>
          <button id="lbq" aria-label="Close">
            &#10005;
          </button>
        </dialog>
        <div className="fx0" id="fx0" aria-hidden="true" hidden />
        <div id="msg" role="status" />
      </>
    </>
  );
}
