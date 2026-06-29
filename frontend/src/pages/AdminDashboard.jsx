function AdminDashboard() {

  return (
    <div className="container mt-5">

      <h2>
        Admin Dashboard
      </h2>

      <div className="row mt-4">

        <div className="col-md-3">

          <div className="card p-3 shadow">

            <h5>Total Users</h5>

            <h2>120</h2>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card p-3 shadow">

            <h5>Total Orders</h5>

            <h2>58</h2>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card p-3 shadow">

            <h5>Products</h5>

            <h2>240</h2>

          </div>

        </div>

        <div className="col-md-3">

          <div className="card p-3 shadow">

            <h5>Revenue</h5>

            <h2>Rs 2M</h2>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminDashboard;