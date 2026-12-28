
import { Link } from "react-router-dom";

export default function Navbar2() {
  return (
    <header className="site-header">
      <Link className="brand" to="/">Cartify<span>AI</span></Link>
      <nav aria-label="Store navigation">
        <Link to="/">Shop</Link>
        <Link to="/userdashboard">Dashboard</Link>
        <Link to="/userlogin">Login</Link>
      </nav>
    </header>
  );
}
