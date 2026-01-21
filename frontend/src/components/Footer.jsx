export default function Footer() {
  return (
    <footer className="bg-dark text-white py-4">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        <div>
          <h5 className="mb-1">LegalGuru</h5>
          <small className="text-muted">Built with React + Vite</small>
        </div>
        <div className="mt-3 mt-md-0">
          <a className="text-white-50 mr-3" href="#about">
            About
          </a>
          <a className="text-white-50 mr-3" href="#practice">
            Practice Areas
          </a>
          <a className="text-white-50" href="mailto:ginto252@gmail.com">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

