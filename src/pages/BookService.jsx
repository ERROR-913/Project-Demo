function BookService() {
  return (
    <div className="container py-5">

      <h1>Book Service</h1>

      <form className="mt-4">

        <input
          className="form-control mb-3"
          placeholder="Full Name"
        />

        <input
          className="form-control mb-3"
          placeholder="Address"
        />

        <input
          type="date"
          className="form-control mb-3"
        />

        <button className="btn btn-primary">
          Confirm Booking
        </button>

      </form>

    </div>
  );
}

export default BookService;