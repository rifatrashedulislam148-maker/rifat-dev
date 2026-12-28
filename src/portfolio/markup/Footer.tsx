// Footer. The small lock opens the admin login
export default function Footer() {
  return (
    <footer className="ftr" id="ftr">
      <div className="w">
        <span id="cpy" />
        <button id="ft" aria-label="Site owner sign in" title="Owner">
          <svg className="gx ui" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 11h14v10H5zM8 11V7c0-5 8-5 8 0v4" />
          </svg>
        </button>
      </div>
    </footer>
  );
}
