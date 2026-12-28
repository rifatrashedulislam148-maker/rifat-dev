// Admin area. The forms are built in engine/fields.js and engine/admin.js
export default function AdminPanel() {
  return (
    <>
      <main id="admin" className="w ad" hidden>
        <p className="svd" id="svd" role="status">
          Everything is saved
        </p>
        <div className="pan" id="pan">
          <nav className="mn" id="mn" aria-label="Admin" />
          <div id="box" />
        </div>
      </main>
    </>
  );
}
