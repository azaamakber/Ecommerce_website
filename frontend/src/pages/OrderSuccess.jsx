import { Link } from "react-router-dom";

function OrderSuccess() {
  return (
    <div className="container mt-5 text-center">

      <h1 className="text-success">
        Order Placed Successfully
      </h1>

      <p>
        Thank you for shopping with us.
      </p>

      <Link
        to="/"
        className="btn btn-primary"
      >
        Back To Home
      </Link>

    </div>
  );
}

export default OrderSuccess;