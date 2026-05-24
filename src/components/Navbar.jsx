import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-10 py-5 flex justify-between items-center shadow-lg">

      <h1 className="text-3xl font-bold text-green-400">
        MediAI
      </h1>

      <div className="flex gap-8 text-lg">
        <Link to="/" className="hover:text-green-400 transition">
          Home
        </Link>

        <Link to="/login" className="hover:text-green-400 transition">
          Login
        </Link>

        <Link to="/signup" className="hover:text-green-400 transition">
          Signup
        </Link>
      </div>

    </nav>
  )
}

export default Navbar