import { practiceAreas } from '../data/content';

export default function PracticeAreas() {
  return (
    <section id="practice" className="container py-5">
      <div className="text-center mb-5">
        <p className="text-primary text-uppercase font-weight-bold mb-2">Services</p>
        <h2 className="display-4 text-dark font-weight-bold">Practice areas</h2>
        <p className="text-muted">
          Core capabilities from onboarding through billing. Extend with your APIs or keep it fully static.
        </p>
      </div>
      <div className="row">
        {practiceAreas.map((area) => (
          <div className="col-md-6 col-lg-3 mb-4" key={area.title}>
            <div className="card h-100 border-0 shadow-sm">
              <img src={area.image} className="card-img-top" alt={area.title} />
              <div className="card-body">
                <h5 className="card-title text-dark">{area.title}</h5>
                <p className="card-text text-muted">{area.copy}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

