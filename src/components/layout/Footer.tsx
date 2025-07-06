import { Link } from "react-router-dom";
import { Instagram, TikTok } from "../icons";

const Footer = () => {
  const FOOTER_LINKS = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
    { name: "Terms of Service", href: "/terms-and-conditions" },
    { name: "Privacy Policy", href: "/support" },
  ];
  return (
    <footer className="bg-[#ffffff33] pb-8 text-sm">
      <div className="section-container">
        <div className="pb-8 flex flex-col md:flex-row items-center justify-between">
          <div className="flex flex-col gap-sm">
            <div className="mb-4 md:mb-0 flex justify-center md:block">
              <Link to="/" className="text-lg font-bold text-blue-900">
                <img src="/images/png/logo-full.png" alt="iRaters logo" />
              </Link>
            </div>
            <nav className="flex-wrap md:gap-4 gap-3 flex justify-center md:justify-start">
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={`${link.href.replace(/ /g, "").toLowerCase()}`}
                  className="text-gray-600 hover:text-brand transition"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
          <div className="mt-4 md:mt-0 flex items-center space-x-4">
            <a
              href="https://instagram.com"
              className="text-gray-600 hover:text-brand"
            >
              <i className="fab fa-instagram"></i>
            </a>
            <a
              href="https://tiktok.com"
              className="text-gray-600 hover:text-brand"
            >
              <i className="fab fa-tiktok"></i>
            </a>
          </div>
          <div className="mt-4 md:mt-0 text-gray-500">
            <p className="text-sm">Follow us</p>
            <div className="flex gap-2 mt-1 justify-center md:justify-start">
              <Link to="#">
                <Instagram />
              </Link>
              <Link to="#">
                <TikTok />
              </Link>
            </div>
          </div>
        </div>
        <div className="mb-6 hidden md:flex justify-center items-center">
          <img
            src="/images/png/logo-button.png"
            alt="iRaters Icon"
            className="mx-auto w-[150px] h-[150px] no-select"
          />
        </div>
        <div className="mt-4 md:mt-0 text-sm text-gray-500 text-center md:text-start">
          © {new Date().getFullYear()} iRaters. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
