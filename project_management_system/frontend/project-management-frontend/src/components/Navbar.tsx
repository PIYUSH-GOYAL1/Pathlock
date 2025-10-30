import { Link } from "react-router-dom";

export default function Navbar() {
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  if (!token) return null;

  return (
    <nav className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center">
      <h2 className="text-xl font-bold">
        <Link to="/">Project Manager</Link>
      </h2>

      <button onClick={logout} className="bg-red-600 px-4 py-1 rounded">
        Logout
      </button>
    </nav>
  );
}
