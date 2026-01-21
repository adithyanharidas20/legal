export default function ContactSection() {
  return (
    <section id="contact" className="container py-5">
      <div className="row align-items-center">
        <div className="col-lg-6 mb-4 mb-lg-0">
          <h2 className="display-4 text-dark font-weight-bold">Ready to launch your React front-end?</h2>
          <p className="text-muted mt-3">
            Start with the static build now and wire it to your Django APIs later. Swap the mock links
            with real endpoints, or add React Query/Axios when you are ready for data.
          </p>
          <div className="mt-4">
            <a className="btn btn-primary btn-lg mr-2 px-4" href="/clientregister">
              Register as Client
            </a>
            <a className="btn btn-outline-secondary btn-lg px-4" href="/advregister">
              Register as Advocate
            </a>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="p-4 bg-secondary text-white rounded shadow-sm">
            <h5 className="mb-3">How to integrate</h5>
            <ul className="list-unstyled mb-0 small">
              <li className="mb-2">
                <i className="fa fa-check text-primary mr-2" />
                Point `.env` API_URL to your Django host and call it via fetch/Axios.
              </li>
              <li className="mb-2">
                <i className="fa fa-check text-primary mr-2" />
                Use React Router for protected routes; reuse Django auth or JWT.
              </li>
              <li className="mb-2">
                <i className="fa fa-check text-primary mr-2" />
                Deploy as static assets (Netlify/Vercel) or serve via Django`s `collectstatic`.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

