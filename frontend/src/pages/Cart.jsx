import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

function Cart() {

  const {
    cartItems,
    removeFromCart,
    increaseQty,
    decreaseQty,
    totalPrice,
  } = useCart();

  return (
    <div className="container mt-5">

      <h2 className="mb-4">Shopping Cart</h2>

      {cartItems.length === 0 ? (

        <div className="alert alert-info">
          No Items In Cart
        </div>

      ) : (

        <>

          {cartItems.map((item) => (

            <div
              key={item.id}
              className="card shadow-sm mb-3"
            >

              <div className="card-body">

                <div className="row align-items-center">

                  {/* Product Image */}

                  <div className="col-md-2 text-center">

                    <img
                      src={
                        item.image
                          ? `http://localhost:5000/uploads/${item.image}`
                          : "https://via.placeholder.com/120"
                      }
                      alt={item.name}
                      className="img-fluid rounded"
                      style={{
                        maxHeight: "100px",
                        objectFit: "cover",
                      }}
                    />

                  </div>

                  {/* Product Name */}

                  <div className="col-md-3">

                    <h5>{item.name}</h5>

                  </div>

                  {/* Price */}

                  <div className="col-md-2">

                    <strong>
                      Rs {item.price}
                    </strong>

                  </div>

                  {/* Quantity */}

                  <div className="col-md-3">

                    <button
                      className="btn btn-danger"
                      onClick={() => decreaseQty(item)}
                    >
                      -
                    </button>

                    <span className="mx-3">
                      {item.quantity}
                    </span>

                    <button
                      className="btn btn-success"
                      onClick={() => increaseQty(item)}
                    >
                      +
                    </button>

                  </div>

                  {/* Remove */}

                  <div className="col-md-2">

                    <button
                      className="btn btn-dark"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>

                  </div>

                </div>

              </div>

            </div>

          ))}

          {/* Total */}

          <div className="card shadow mt-4">

            <div className="card-body">

              <h3>

                Total : Rs {totalPrice}

              </h3>

              <Link
                to="/checkout"
                className="btn btn-primary mt-3"
              >
                Proceed To Checkout
              </Link>

            </div>

          </div>

        </>

      )}

    </div>
  );
}

export default Cart;