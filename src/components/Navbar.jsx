import logo from "../public/logo.svg";
import { navLinks } from "/constants";
import search from "../public/search.svg";
import cart from "../public/cart.svg";
const Navbar = () => {
  return (
    <header>
      <nav>
        <img src={logo} alt="Apple Logo" />
        <ul>
          {navLinks.map(({ label }) => (
            <li key={label}>
              <a href={label}>{label}</a>
            </li>
          ))}
        </ul>
        <div className="flex gap-2">
          <button>
            <img src={search} alt="search" />
          </button>
          <button>
            <img src={cart} alt="cart" />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
