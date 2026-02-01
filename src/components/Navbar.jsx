import Logo from "./Logo";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Logo width={120} />
      <a href="#contact" className="nav-cta">Contact</a>
    </nav>
  );
}
