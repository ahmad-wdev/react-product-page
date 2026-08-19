import logo from "../assets/logo.png";
function Header() {
  return (
    <header className="header">
      <a href="#">
        <img src={logo} alt="headphone" className="logo" />
      </a>
      <h1 className="heading">Wireless Headphones</h1>
    </header>
  );
}
export default Header;
