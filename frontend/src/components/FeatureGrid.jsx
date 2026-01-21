export default function FeatureGrid({ features }) {
  return (
    <section id="features" className="container-fluid my-5">
      <div className="row">
        {features.map((feature, idx) => (
          <div className="col-lg-4 p-0" key={feature.title}>
            <div
              className={`d-flex align-items-center ${
                idx % 2 === 0 ? 'bg-secondary' : 'bg-primary'
              } text-white px-5 feature-card`}
            >
              <i className={`${feature.icon} display-3 ${idx % 2 === 0 ? 'text-primary' : 'text-secondary'} mr-3`} />
              <div>
                <h2 className="text-white mb-3">{feature.title}</h2>
                <p className="mb-0">{feature.copy}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

