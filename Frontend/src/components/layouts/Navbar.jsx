import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b-2 fixed top-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">

        {/* LOGO */}
        <h1 className="text-xl font-bold text-primary">TRICE</h1>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex gap-6">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/courses">Courses</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-4">

          {/* CTA BUTTON (hide on small) */}
          <button className="hidden md:block bg-primary text-white px-4 py-2 rounded-lg">
            Join Now
          </button>

          {/* HAMBURGER */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden bg-white border-t shadow-lg">
          <div className="flex flex-col items-center gap-4 py-4">

            <NavLink to="/" onClick={() => setIsOpen(false)}>
              Home
            </NavLink>

            <NavLink to="/courses" onClick={() => setIsOpen(false)}>
              Courses
            </NavLink>

            <NavLink to="/about" onClick={() => setIsOpen(false)}>
              About
            </NavLink>

            <NavLink to="/contact" onClick={() => setIsOpen(false)}>
              Contact
            </NavLink>

            <button className="bg-primary text-white px-4 py-2 rounded-lg">
              Join Now
            </button>

          </div>
        </div>
      )}
    </div>
  );
}