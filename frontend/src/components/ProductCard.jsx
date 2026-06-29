import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {

    const { addToCart } = useCart();

    return (

        <div className="col-md-3 mb-4">

            <div className="card h-100 shadow">

                <img
                    src={
                        product.image
                            ? `http://localhost:5000/uploads/${product.image}`
                            : "https://via.placeholder.com/300x250?text=No+Image"
                    }
                    className="card-img-top"
                    alt={product.name}
                    style={{
                        height: "220px",
                        objectFit: "cover"
                    }}
                />

                <div className="card-body d-flex flex-column">

                    <h5>{product.name}</h5>

                    <small className="text-muted">

                        {product.category}

                    </small>

                    <h4 className="text-success mt-2">

                        Rs. {product.price}

                    </h4>

                    <div className="mt-auto">

                        <Link
                            to={`/product/${product.id}`}
                            className="btn btn-outline-dark w-100 mb-2"
                        >
                            View Details
                        </Link>

                        <button
                            className="btn btn-success w-100"
                            onClick={() => addToCart(product)}
                        >
                            Add To Cart
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default ProductCard;