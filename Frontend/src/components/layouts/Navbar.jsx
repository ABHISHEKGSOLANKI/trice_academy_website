import { Menu, PhoneCall, X } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import Button from "../common/Button";
import Container from "../common/Container";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Courses", to: "/courses" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

function navLinkClass({ isActive }) {
  return [
    "rounded-full px-4 py-2 text-sm font-medium transition",
    isActive ? "bg-teal-50 text-teal-800" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900",
  ].join(" ");
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/60 bg-white/80 backdrop-blur-xl">
      <Container className="py-3">
        <div className="flex items-center justify-between gap-4">
          <NavLink className="flex items-center gap-3" to="/" onClick={() => setIsOpen(false)}>
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-sm font-black text-white">
              T
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-teal-700">Trice Academy</p>
              <p className="text-xs text-slate-500">Hybrid coaching for high-stakes exams</p>
            </div>
          </NavLink>

          <nav className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => (
              <NavLink key={item.to} className={navLinkClass} to={item.to}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a className="inline-flex items-center gap-2 text-sm font-medium text-slate-600" href="tel:+919000000000">
              <PhoneCall size={16} />
              Call counselling desk
            </a>
            <Button to="/contact?intent=demo">Book Free Demo</Button>
          </div>

          <button
            aria-expanded={isOpen}
            aria-label="Toggle navigation"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 lg:hidden"
            onClick={() => setIsOpen((value) => !value)}
            type="button"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {isOpen ? (
          <div className="mt-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-xl lg:hidden">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  className={navLinkClass}
                  onClick={() => setIsOpen(false)}
                  to={item.to}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-3">
              <Button to="/contact?intent=demo" onClick={() => setIsOpen(false)}>
                Book Free Demo
              </Button>
              <Button className="justify-center" to="/contact" variant="secondary" onClick={() => setIsOpen(false)}>
                Talk To Counsellor
              </Button>
            </div>
          </div>
        ) : null}
      </Container>
    </header>
  );
}
