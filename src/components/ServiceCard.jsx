function ServiceCard(props) {
  return (
    <div className="col-md-4 mb-4">

      <div className="card shadow h-100">

        <img
          src={props.image}
          className="card-img-top"
          alt={props.title}
        />

        <div className="card-body">

          <h5>{props.title}</h5>

          <p>{props.description}</p>

          <button className="btn btn-primary">
            Book Now
          </button>

        </div>

      </div>

    </div>
  );
}

export default ServiceCard;