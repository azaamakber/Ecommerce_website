import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { cartItems } = useCart();
    const { user, logout } = useAuth();
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container">

        <Link className="navbar-brand fw-bold" to="/">
          E-Shop
        </Link>

        <button
          className="navbar-toggler"
          data-bs-toggle="collapse"
          data-bs-target="#menu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menu">

          <form className="d-flex mx-auto w-50">
            <input
              className="form-control"
              placeholder="Search Products..."
            />
          </form>

          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
  <Link className="nav-link" to="/cart">
    Cart ({cartItems.length})
  </Link>
</li>

           {
  user ? (
    <li className="nav-item dropdown">

      <button
        className="btn btn-outline-light dropdown-toggle"
        data-bs-toggle="dropdown"
      >
        {user.name}
      </button>

      <ul className="dropdown-menu">

        <li>
          <Link
            className="dropdown-item"
            to="/profile"
          >
            Profile
          </Link>
        </li>

        <li>
          <button
            className="dropdown-item"
            onClick={logout}
          >
            Logout
          </button>
        </li>

      </ul>

    </li>
  ) : (
    <>
      <li className="nav-item">
        <Link
          className="nav-link"
          to="/login"
        >
          Login
        </Link>
      </li>

      <li className="nav-item">
        <Link
          className="nav-link"
          to="/register"
        >
          Register
        </Link>
      </li>
    </>
  )
}

          </ul>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;