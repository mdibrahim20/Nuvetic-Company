import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Button from "../ui/Button";
import { useSetting } from "../../hooks/useApi";

const ROUTE_BY_PAGEKEY = {
  HOME: "/",
  SERVICES: "/services",
  WORK: "/work",
  PROCESS: "/process",
  ABOUT: "/about",
  INSIGHTS: "/insights",
  CONTACT: "/contact",
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  
  const { data: navbar } = useSetting("navbar");
  const { data: general } = useSetting("general");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!navbar || !general) {
    return null; // or a loading skeleton
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all ${
        scrolled ? "bg-black/90 backdrop-blur border-b border-white/5 py-4" : "py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <NavLink to="/" className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
            {(general.siteName || "N")[0]}
          </div>
          <span className="text-white font-bold text-xl">{general.siteName}</span>
        </NavLink>

        {/* Desktop links */}
        <div className="hidden md:flex gap-8">
          {navbar.links
            .filter((l) => l.visible)
            .map((link) => (
              <NavLink
                key={link.id}
                to={ROUTE_BY_PAGEKEY[link.page] || "/"}
                className={({ isActive }) =>
                  `text-sm font-medium ${
                    isActive ? "text-white" : "text-slate-400 hover:text-white"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex gap-3">
          {navbar.ctaButton.enabled && (
            <NavLink to={ROUTE_BY_PAGEKEY[navbar.ctaButton.page] || "/contact"}>
              <Button variant="primary">{navbar.ctaButton.text}</Button>
            </NavLink>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-slate-950 border-t border-white/10 p-6 space-y-4">
          {navbar.links
            .filter((l) => l.visible)
            .map((link) => (
              <NavLink
                key={link.id}
                to={ROUTE_BY_PAGEKEY[link.page] || "/"}
                onClick={() => setMobileOpen(false)}
                className="block text-lg text-slate-300"
              >
                {link.label}
              </NavLink>
            ))}

          {navbar.ctaButton.enabled && (
            <NavLink
              to={ROUTE_BY_PAGEKEY[navbar.ctaButton.page] || "/contact"}
              onClick={() => setMobileOpen(false)}
            >
              <Button variant="primary" className="w-full">
                {navbar.ctaButton.text}
              </Button>
            </NavLink>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
