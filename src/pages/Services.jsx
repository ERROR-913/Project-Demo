function Services() {
  const services = [
    "Home Cleaning",
    "Electrician",
    "Plumber",
    "Painter",
    "Gardening",
    "AC Repair",
    "Car Wash",
    "Appliance Repair",
  ];

  return (
    <div className="container py-5">
      <h1 className="text-center mb-4">Our Services</h1>

      <div className="row">
        {services.map((service, index) => (
          <div className="col-md-3 mb-4" key={index}>
            <div className="card shadow text-center p-4">
              <h5>{service}</h5>

              <button className="btn btn-primary mt-3">
                Book Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;