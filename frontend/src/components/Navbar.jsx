function Navbar() {
  return (
    <nav className="navbar">
      <h2>CareerBridge</h2>

      <div className="nav-links">
        <a href="/">Home</a>
        <a href="/login">Login</a>
        <a href="/register">Register</a>
        <a href="/opportunities">Browse Opportunities</a>
      </div>
    </nav>
  );
}

export default Navbar;