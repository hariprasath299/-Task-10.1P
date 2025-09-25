export default function TopNav() {
  return (
    <header className="topnav">
      <div className="logo">DEV@Deakin</div>

      <form className="search">
        <input placeholder="Search…" aria-label="Search" />
      </form>

      <nav className="actions">
        <button className="btn ghost">Post</button>
        <button className="btn">Login</button>
      </nav>
    </header>
  );
}
