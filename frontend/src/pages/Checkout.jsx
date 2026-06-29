import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useState } from "react";
import API from "../api/api";

function Checkout() {

  const navigate = useNavigate();

  const {
    cartItems,
    totalPrice,
  } = useCart();

  const [formData, setFormData] = useState({
  fullName: "",
  email: "",
  phone: "",
  country: "",
  city: "",
  street: "",
  postalCode: "",
});

const handleChange = (e) => {

  setFormData({
    ...formData,
    [e.target.name]: e.target.value,
  });

};

  const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    const token = localStorage.getItem("token");

    const shipping_address = `
${formData.fullName}
${formData.phone}
${formData.street}
${formData.city}
${formData.country}
${formData.postalCode}
`;

    const items = cartItems.map(item => ({
      product_id: item.product_id ?? item.id,
      quantity: item.quantity,
      price: item.price
    }));

    await API.post(
      "/orders",
      {
        total_amount: totalPrice,
        shipping_address,
        payment_method: "Cash On Delivery",
        items,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    alert("Order Placed Successfully");

    navigate("/order-success");

  }

  catch (error) {

    console.log(error);

    alert(
      error.response?.data?.message ||
      "Failed to place order."
    );

  }

};

  return (
    <div className="container mt-5">

      <div className="row">

        <div className="col-md-8">

          <h2>
            Shipping Address
          </h2>

          <form onSubmit={handleSubmit}>

            <input
  required
  name="fullName"
  value={formData.fullName}
  onChange={handleChange}
  className="form-control mb-3"
  placeholder="Full Name"
/>

<input
  required
  name="fullName"
  value={formData.Email}
  onChange={handleChange}
  className="form-control mb-3"
  placeholder="Email"
/>

<input
  required
  name="fullName"
  value={formData.PhoneNumber}
  onChange={handleChange}
  className="form-control mb-3"
  placeholder="Phone Number"
/>

            <input
              required
              name="country"
              value={formData.country}
              onChange={handleChange}
              className="form-control mb-3"
              placeholder="Country"
            />

            <input
              required
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="form-control mb-3"
              placeholder="City"
            />

            <input
              required
              name="street"
              value={formData.streetAddress}
              onChange={handleChange}
              className="form-control mb-3"
              placeholder="Street Address"
            />

            <input
              required
              name="postalCode"
              value={formData.postalCode}
              onChange={handleChange}
              className="form-control mb-3"
              placeholder="Postal Code"
            />

            <button
              className="btn btn-success"
            >
              Confirm Order
            </button>

          </form>

        </div>

        <div className="col-md-4">

          <div className="card p-3">

            <h3>
              Order Summary
            </h3>

            <hr />

            {cartItems.map((item) => (

              <div
                key={item.id}
                className="mb-2"
              >

                <strong>
                  {item.name}
                </strong>

                <br />

                Qty:
                {item.quantity}

                <br />

                Rs {item.price}

              </div>

            ))}

            <hr />

            <h4>
              Total:
              Rs {totalPrice}
            </h4>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Checkout;