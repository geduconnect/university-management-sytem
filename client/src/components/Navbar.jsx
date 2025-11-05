import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <Link className="navbar-brand text-white fw-bold" to="/">
        🎓 University Panel
      </Link>
      <div className="ms-auto">
        <Link
          to="/"
          className={`btn btn-sm me-2 ${
            pathname === "/" ? "btn-success" : "btn-outline-light"
          }`}
        >
          Master
        </Link>
        <Link
          to="/students"
          className={`btn btn-sm me-2 ${
            pathname === "/students" ? "btn-success" : "btn-outline-light"
          }`}
        >
          Students
        </Link>
        <Link
          to="/payments"
          className={`btn btn-sm ${
            pathname === "/payments" ? "btn-warning text-dark" : "btn-outline-light"
          }`}
        >
          Payments
        </Link>
      </div>
    </nav>
  );
}
