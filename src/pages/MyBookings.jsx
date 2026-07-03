function MyBookings() {
  return (
    <div className="container py-5">
      <h1 className="mb-4">My Bookings</h1>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Service</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Home Cleaning</td>
            <td>10 July 2026</td>
            <td>
              <span className="badge bg-success">Confirmed</span>
            </td>
          </tr>

          <tr>
            <td>Electrician</td>
            <td>15 July 2026</td>
            <td>
              <span className="badge bg-warning">Pending</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default MyBookings;