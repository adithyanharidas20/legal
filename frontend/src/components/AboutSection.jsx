import { stats } from '../data/content';

export default function AboutSection() {
  return (
    <section id="about" className="container py-5">
      <div className="row align-items-center">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <img className="img-fluid rounded shadow" src="/img/about.jpg" alt="LegalGuru office" />
        </div>
        <div className="col-lg-6">
          <p className="text-primary text-uppercase font-weight-bold mb-2">About LegalGuru</p>
          <h2 className="display-4 text-dark font-weight-bold">Built for modern legal teams</h2>
          <p className="mt-3">
            LegalGuru blends a clean client experience with powerful back-office tools. Manage
            onboarding, collaborate with clients, and keep payment workflows transparent—all while
            preserving the trust and confidentiality your practice demands.
          </p>
          <p className="mt-3">
            Use the platform as a standalone front-end for your Django services or connect it to new
            APIs. Components are modular, mobile-friendly, and ready to extend.
          </p>
          <div className="d-flex flex-wrap mt-4">
            {stats.map((item) => (
              <div className="pr-4 mb-3" key={item.label}>
                <h3 className="text-primary mb-1">{item.value}</h3>
                <small className="text-muted text-uppercase">{item.label}</small>
              </div>
            ))}
          </div>
          <a href="#practice" className="btn btn-lg px-4 btn-outline-primary mt-3">
            Explore the workflow
          </a>
        </div>
      </div>
    </section>
  );
}

