import { useEffect, useState } from "react";
import "./style.css";
import { VscGrabber, VscClose } from "react-icons/vsc";
import { Link } from "react-router-dom";
import { logotext, socialprofils } from "../contentoption";
import Themetoggle from "../components/themetoggle";

const MENU = [
  { to: "/", label: "Home" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const SOCIAL = [
  { href: socialprofils.facebook, label: "Facebook" },
  { href: socialprofils.github, label: "GitHub" },
  { href: socialprofils.linkedin, label: "LinkedIn" },
];

const Headermain = () => {
  const [isOpen, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    document.body.classList.toggle("ovhidden", isOpen);
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <>
      <header className="fixed-top site__header">
        <div className="d-flex align-items-center justify-content-between">
          <Link className="navbar-brand nav_ac" to="/" onClick={closeMenu}>
            {logotext}
          </Link>
          <div className="d-flex align-items-center">
            <Themetoggle />
            <button
              type="button"
              className="menu__button nav_ac"
              onClick={() => setOpen(!isOpen)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
              aria-controls="site-menu"
            >
              {isOpen ? <VscClose /> : <VscGrabber />}
            </button>
          </div>
        </div>

        <nav
          id="site-menu"
          aria-label="Main"
          className={`site__navigation ${isOpen ? "menu__opend" : ""}`}
        >
          <div className="bg__menu h-100">
            <div className="menu__wrapper">
              <div className="menu__container p-3">
                <ul className="the_menu">
                  {MENU.map(({ to, label }) => (
                    <li className="menu_item" key={to}>
                      <Link onClick={closeMenu} to={to} className="my-3">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="menu_footer d-flex flex-column flex-md-row justify-content-between align-items-md-center position-absolute w-100 p-3">
            <div className="d-flex">
              {SOCIAL.map(({ href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {label}
                </a>
              ))}
            </div>
            <p className="copyright m-0">
              © {new Date().getFullYear()} {logotext}
            </p>
          </div>
        </nav>
      </header>
      <div className="br-top"></div>
      <div className="br-bottom"></div>
      <div className="br-left"></div>
      <div className="br-right"></div>
    </>
  );
};

export default Headermain;
