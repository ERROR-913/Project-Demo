import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="bg-primary text-white py-5">

      <div className="container text-center">

        <h1 className="display-4 fw-bold">
          Home Services At Your Doorstep
        </h1>

        <p className="lead">
          Book Electrician, Plumber, Cleaning and more in minutes.
        </p>

        <Link to="/services" className="btn btn-light btn-lg mt-3">
          Explore Services
        </Link>

      </div>

    </section>
  );
}

export default Hero;
