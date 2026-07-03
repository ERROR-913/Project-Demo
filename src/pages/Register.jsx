function Register() {
  return (
    <div className="container py-5">

      <div className="col-md-5 mx-auto">

        <div className="card shadow p-4">

          <h2 className="text-center mb-4">
            Register
          </h2>

          <input
            className="form-control mb-3"
            placeholder="Full Name"
          />

          <input
            className="form-control mb-3"
            placeholder="Email"
          />

          <input
            type="password"
            className="form-control mb-3"
            placeholder="Password"
          />

          <button className="btn btn-success w-100">
            Create Account
          </button>

        </div>

      </div>

    </div>
  );
}

export default Register;