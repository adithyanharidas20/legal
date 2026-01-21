import { useState } from 'react';

const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Practice Areas', href: '#practice' },
  { label: 'Features', href: '#features' },
  { label: 'Contact', href: '#contact' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header id="top" className="container-fluid p-0 nav-bar shadow-sm sticky-top">
      <nav className="navbar navbar-expand-lg bg-none navbar-dark py-3 px-3 px-md-4">
        <a href="#top" className="navbar-brand">
          <h1 className="m-0 display-4 font-weight-bold text-uppercase text-white">
            LegalGuru
          </h1>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className={`navbar-collapse ${open ? 'show' : 'collapse'} justify-content-end`} id="navbarCollapse">
          <div className="navbar-nav ml-auto p-3 p-lg-0 bg-secondary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`nav-item nav-link ${link.href === '#top' ? 'active' : ''}`}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a className="btn btn-outline-light ml-lg-3 mt-3 mt-lg-0 px-3" href="/advlogin">
              Advocate Login
            </a>
            <a className="btn btn-primary ml-lg-2 mt-3 mt-lg-0 px-3" href="/clientlogin">
              Client Login
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

