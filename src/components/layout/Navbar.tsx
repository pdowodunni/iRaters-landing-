import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Button from "../../utils/Buttons";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const NAVBAR_LINKS = [
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Support", href: "/support" },
  ];

  return (
    <header>
      <div className="nav-back backdrop-blur-[25px] fixed top-10 z-50 translate-x-[-50%] left-[50%] rounded-full">
        <nav className="max-w-5xl w-[95vw] mx-auto px-9 py-4 flex items-center justify-between relative">
          {/* LEFT */}
          <ul className="hidden md:flex space-x-6 text-sm font-medium text-gray-700">
            {NAVBAR_LINKS.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.href}
                  className={({ isActive }) =>
                    isActive
                      ? "text-blue-800 font-bold transition hover:text-primary"
                      : "text-gray-700 hover:text-primary transition"
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* CENTER */}
          <Link to="/" className="text-lg font-bold text-blue-900">
            <img src="/images/png/logo-full.png" alt="iRaters logo" />
          </Link>

          {/* RIGHT */}
          <div className="hidden md:block">
            <a href="#download">
              <Button
                varient="fill"
                onClick={() => console.log("clicked")}
                className="w-[170px] h-[46px] font-manrope-medium text-sm"
              >
                Download App
              </Button>
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden flex items-center text-gray-700 focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.3 }}
              />
            </svg>
          </button>
        </nav>
      </div>

      {/* Mobile Dropdown - with AnimatePresence */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobileMenu"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="nav-back backdrop-blur-[25px] fixed top-[99px] right-5 w-[189px] md:hidden z-40 rounded-xl"
          >
            <ul className="flex flex-col p-4 space-y-7 text-gray-700 text-start">
              {NAVBAR_LINKS.map((link) => (
                <li key={link.name}>
                  <NavLink
                    to={link.href}
                    className={({ isActive }) =>
                      isActive
                        ? "text-blue-800 font-bold transition hover:text-primary"
                        : "text-gray-700 hover:text-primary transition"
                    }
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </NavLink>
                </li>
              ))}
              <li>
                <a
                  href="#download"
                  className="block text-primary transition font-semibold"
                  onClick={() => setIsOpen(false)}
                >
                  Download App
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
